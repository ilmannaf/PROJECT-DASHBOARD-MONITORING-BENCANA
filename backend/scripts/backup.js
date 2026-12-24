#!/usr/bin/env node
require("dotenv").config({ override: false });

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const mysql = require("mysql2/promise");

function getArg(name, fallback) {
  const index = process.argv.indexOf(`--${name}`);
  return index !== -1 ? process.argv[index + 1] : fallback;
}

function quoteValue(connection, value) {
  return connection.escape(value);
}

function buildInsert(connection, table, columns, rows) {
  const columnsSql = `(${columns.map((column) => "`" + column + "`").join(", ")})`;

  const values = rows.map((row) => {
    const valuesSql = columns
      .map((column) => quoteValue(connection, row[column] ?? null))
      .join(", ");
    return `(${valuesSql})`;
  });

  return `INSERT INTO \`${table}\` ${columnsSql} VALUES\n${values.join(",\n")};\n`;
}

async function main() {
  const dbName = getArg("database", process.env.DB_NAME);
  const outDir = path.resolve(__dirname, "..", "..", "backups");
  const retentionDays = Number.parseInt(getArg("retention", "14"), 10) || 14;

  if (!dbName) {
    throw new Error(
      "Nama database kosong. Isi DB_NAME di .env atau pakai --database <nama>.",
    );
  }

  fs.mkdirSync(outDir, { recursive: true });

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: dbName,
  });

  try {
    await connection.query("START TRANSACTION WITH CONSISTENT SNAPSHOT");

    const [tables] = await connection.query(
      "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? ORDER BY TABLE_NAME",
      [dbName],
    );

    if (tables.length === 0) {
      throw new Error(`Tabel tidak ditemukan di database ${dbName}`);
    }

    let dump = `-- Backup BPBD Monitoring System\n-- Database: ${dbName}\n-- Dibuat: ${new Date().toISOString()}\n-- Tabel: ${tables.length}\n\n`;
    dump += "SET FOREIGN_KEY_CHECKS = 0;\n";

    let rowCount = 0;

    for (const { TABLE_NAME: table } of tables) {
      const [createRows] = await connection.query(
        `SHOW CREATE TABLE \`${table}\``,
      );
      const createTable =
        createRows[0]["Create Table"] || createRows[0].create_table;
      dump += `\n-- Table: ${table}\nDROP TABLE IF EXISTS \`${table}\`;\n${createTable};\n`;

      const [rows] = await connection.query(`SELECT * FROM \`${table}\``);
      rowCount += rows.length;

      if (rows.length > 0) {
        const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
        dump += buildInsert(connection, table, columns, rows);
      }
    }

    dump += "\nSET FOREIGN_KEY_CHECKS = 1;\n";

    const timestamp = new Date()
      .toISOString()
      .replace(/[:.]/g, "-")
      .slice(0, 19);
    const fileName = `backup-${dbName}-${timestamp}.sql.gz`;
    const filePath = path.join(outDir, fileName);
    const compressed = zlib.gzipSync(dump, { level: 9 });

    fs.writeFileSync(filePath, compressed);

    const cutoff = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
    const files = fs
      .readdirSync(outDir)
      .filter(
        (file) =>
          file.startsWith(`backup-${dbName}-`) && file.endsWith(".sql.gz"),
      )
      .map((file) => ({
        file,
        path: path.join(outDir, file),
        mtime: fs.statSync(path.join(outDir, file)).mtimeMs,
      }))
      .filter((item) => item.mtime < cutoff);

    for (const old of files) fs.unlinkSync(old.path);

    console.log(`Backup selesai: ${filePath}`);
    console.log(
      `Tabel: ${tables.length}, baris: ${rowCount}, ukuran: ${(compressed.length / 1024).toFixed(1)} kB`,
    );
    console.log(`Retensi: ${retentionDays} hari`);
  } finally {
    await connection.query("ROLLBACK").catch(() => {});
    await connection.end();
  }
}

main().catch((error) => {
  console.error("Backup gagal:", error.message);
  process.exit(1);
});
