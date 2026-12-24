const fs = require("fs");
const path = require("path");
require("dotenv").config({ override: false });
const mysql = require("mysql2/promise");

const TEST_DB = "sistem_kebencanaan_test";
const ROOT = path.resolve(__dirname, "../..");

async function resetTestDatabase() {
  const setupSql = fs
    .readFileSync(path.join(ROOT, "backend/database/setup.sql"), "utf8")
    .replace(
      /CREATE DATABASE IF NOT EXISTS sistem_kebencanaan\b/g,
      `CREATE DATABASE IF NOT EXISTS ${TEST_DB}`,
    )
    .replace(/\bUSE sistem_kebencanaan\b/g, `USE ${TEST_DB}`);

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD,
    multipleStatements: true,
  });

  await conn.query(setupSql);
  await conn.end();
}

async function truncateTransactionalTables(pool) {
  await pool.query("SET FOREIGN_KEY_CHECKS = 0");
  for (const table of [
    "admin_audit_logs",
    "report_logs",
    "report_photos",
    "reports",
  ]) {
    const [rows] = await pool.query(
      "SELECT COUNT(*) AS total FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?",
      [table],
    );
    if (rows[0].total === 0) continue;
    await pool.query(`TRUNCATE TABLE ${table}`);
  }
  await pool.query("SET FOREIGN_KEY_CHECKS = 1");
}

module.exports = { TEST_DB, resetTestDatabase, truncateTransactionalTables };
