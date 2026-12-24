process.env.DB_NAME = "sistem_kebencanaan_test";
process.env.JWT_SECRET = "test-secret-do-not-use-in-production";
process.env.NODE_ENV = "test";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { before, after, beforeEach, test } = require("node:test");
const request = require("supertest");
const jwt = require("jsonwebtoken");
const sharp = require("sharp");

const { resetTestDatabase, truncateTransactionalTables } = require("./helpers");

let app;
let pool;

const PUBLIC_DIR = path.resolve(__dirname, "../uploads/public");
const ADMIN_EMAIL = "admin@ilmannafia.go.id";
const ADMIN_PASSWORD = "admin123";
let adminToken;
let adminId;

function snapshotPublicDir() {
  return new Set(fs.existsSync(PUBLIC_DIR) ? fs.readdirSync(PUBLIC_DIR) : []);
}

function removeNewPublicFiles(before) {
  if (!fs.existsSync(PUBLIC_DIR)) return;
  for (const file of fs.readdirSync(PUBLIC_DIR)) {
    if (!before.has(file)) fs.unlinkSync(path.join(PUBLIC_DIR, file));
  }
}

async function loginAdmin() {
  const res = await request(app)
    .post("/api/auth/login")
    .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });

  assert.equal(res.status, 200, `login gagal: ${JSON.stringify(res.body)}`);
  return { token: res.body.token, id: res.body.user.id };
}

before(async () => {
  await resetTestDatabase();
  app = require("../src/app");
  // Socket.IO digantung di server.js; untuk test cukup beri mock emit.
  app.set("io", { emit: () => {} });
  pool = require("../src/config/db");
  const admin = await loginAdmin();
  adminToken = admin.token;
  adminId = admin.id;
});

beforeEach(async () => {
  await truncateTransactionalTables(pool);
});

after(async () => {
  await pool.end();
});

test("laporan publik berhasil dibuat dan tidak membocorkan data pelapor", async () => {
  const before = snapshotPublicDir();

  const res = await request(app).post("/api/reports").send({
    reporter_name: "Pelapor Test",
    reporter_phone: "0812-0000-0000",
    disaster_type: "Banjir",
    description: "Air masuk tanah rumah",
    address: "Jl. Test No. 1, Semarang",
    latitude: -7.0,
    longitude: 110.4,
  });

  assert.equal(res.status, 201);
  assert.match(res.body.tracking_code, /^BPBD-\d{4}-[0-9A-F]{8}$/);
  assert.equal(res.body.report_id > 0, true);

  const [rows] = await pool.query("SELECT * FROM reports WHERE id = ?", [
    res.body.report_id,
  ]);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].status, "baru");
  assert.equal(rows[0].reporter_name, "Pelapor Test");

  const publicRes = await request(app).get("/api/reports/public");
  assert.equal(publicRes.status, 200);
  assert.equal(publicRes.body.length, 1);
  assert.equal(publicRes.body[0].reporter_name, undefined);
  assert.equal(publicRes.body[0].reporter_phone, undefined);

  removeNewPublicFiles(before);
});

test("laporan publik validasi wajib", async () => {
  const res = await request(app)
    .post("/api/reports")
    .send({ reporter_name: "", disaster_type: "Banjir", address: "" });

  assert.equal(res.status, 400);
  assert.match(res.body.message, /wajib diisi/i);
});

test("status laporan butuh token valid dan token kedaluwarsa dapat 401", async () => {
  const created = await request(app).post("/api/reports").send({
    reporter_name: "Pelapor Auth",
    disaster_type: "Kebakaran",
    address: "Jl. Auth No. 2",
  });
  assert.equal(created.status, 201);

  const noToken = await request(app)
    .patch(`/api/reports/${created.body.report_id}/status`)
    .send({ status: "diverifikasi" });
  assert.equal(noToken.status, 401);

  const expiredToken = jwt.sign(
    { id: adminId, role: "admin", name: "Admin BPBD" },
    process.env.JWT_SECRET,
    { expiresIn: -10 },
  );
  const expired = await request(app)
    .patch(`/api/reports/${created.body.report_id}/status`)
    .set("Authorization", `Bearer ${expiredToken}`)
    .send({ status: "diverifikasi" });
  assert.equal(expired.status, 401);
});

test("admin bisa mengubah status dan menghasilkan log + audit entri", async () => {
  const created = await request(app).post("/api/reports").send({
    reporter_name: "Pelapor Status",
    disaster_type: "Longsor",
    address: "Jl. Status No. 3",
  });
  assert.equal(created.status, 201);

  const res = await request(app)
    .patch(`/api/reports/${created.body.report_id}/status`)
    .set("Authorization", `Bearer ${adminToken}`)
    .send({ status: "diverifikasi", note: "Sudah diperiksa" });

  assert.equal(res.status, 200);
  assert.equal(res.body.status, "diverifikasi");

  const [logs] = await pool.query(
    "SELECT * FROM report_logs WHERE report_id = ? ORDER BY id DESC LIMIT 1",
    [created.body.report_id],
  );
  assert.equal(logs.length, 1);
  assert.equal(logs[0].status_to, "diverifikasi");
  assert.equal(logs[0].updated_by, adminId);

  const [audit] = await pool.query(
    "SELECT * FROM admin_audit_logs WHERE user_id = ? AND action LIKE ? ORDER BY id DESC LIMIT 1",
    [adminId, "%/reports/%"],
  );
  assert.equal(audit.length, 1);
  assert.equal(audit[0].method, "PATCH");
});

test("status laporan yang tidak valid ditolak", async () => {
  const created = await request(app).post("/api/reports").send({
    reporter_name: "Pelapor Invalid",
    disaster_type: "Gempa Bumi",
    address: "Jl. Invalid",
  });
  assert.equal(created.status, 201);

  const res = await request(app)
    .patch(`/api/reports/${created.body.report_id}/status`)
    .set("Authorization", `Bearer ${adminToken}`)
    .send({ status: "bukan_status" });

  assert.equal(res.status, 400);
});

test("audit log hanya bisa diakses admin dan menampilkan entri", async () => {
  const created = await request(app).post("/api/reports").send({
    reporter_name: "Pelapor Audit",
    disaster_type: "Banjir",
    address: "Jl. Audit No. 5",
  });
  assert.equal(created.status, 201);

  const patched = await request(app)
    .patch(`/api/reports/${created.body.report_id}/status`)
    .set("Authorization", `Bearer ${adminToken}`)
    .send({ status: "selesai" });
  assert.equal(patched.status, 200);

  const publicRes = await request(app).get("/api/audit-logs");
  assert.equal(publicRes.status, 401);

  const res = await request(app)
    .get("/api/audit-logs?page=1&limit=10")
    .set("Authorization", `Bearer ${adminToken}`);

  assert.equal(res.status, 200);
  assert.ok(res.body.data.length >= 1);
  assert.equal(res.body.meta.total >= 1, true);
  assert.equal(res.body.data[0].method, "PATCH");
  assert.match(res.body.data[0].action, /\/reports\//);
  assert.equal(res.body.data[0].user_email, ADMIN_EMAIL);
});

test("upload HTML yang menyamar sebagai image/jpeg ditolak", async () => {
  const before = snapshotPublicDir();
  const html = Buffer.from('<script>alert("xss")</script>');

  const res = await request(app)
    .post("/api/reports")
    .field("reporter_name", "Hacker Upload")
    .field("disaster_type", "Banjir")
    .field("address", "Jl. Hacker")
    .attach("photos", html, {
      filename: "evil.html",
      contentType: "image/jpeg",
    });

  assert.equal(res.status, 400);

  const [rows] = await pool.query(
    "SELECT id FROM reports WHERE reporter_name = 'Hacker Upload'",
  );
  assert.equal(rows.length, 0);

  const htmlFiles = fs
    .readdirSync(PUBLIC_DIR)
    .filter((file) => file.endsWith(".html") && !before.has(file));
  assert.equal(htmlFiles.length, 0);
  assert.equal(before.size, fs.readdirSync(PUBLIC_DIR).length);

  removeNewPublicFiles(before);
});

test("upload PNG valid diproses ulang, disimpan aman, dan bisa diakses sebagai image", async () => {
  const before = snapshotPublicDir();
  const png = await sharp({
    create: { width: 32, height: 32, channels: 3, background: "#ff8800" },
  })
    .png()
    .toBuffer();

  const res = await request(app)
    .post("/api/reports")
    .field("reporter_name", "Pelapor Foto")
    .field("disaster_type", "Banjir")
    .field("address", "Jl. Foto No. 4")
    .attach("photos", png, {
      filename: "wrong-name.png",
      contentType: "image/png",
    });

  assert.equal(res.status, 201);

  const [photos] = await pool.query(
    "SELECT photo_url FROM report_photos WHERE report_id = ?",
    [res.body.report_id],
  );
  assert.equal(photos.length, 1);
  assert.match(photos[0].photo_url, /\.(jpg|png|webp)$/);
  assert.ok(!/\.html$/.test(photos[0].photo_url));

  const fileName = photos[0].photo_url.split("/").pop();
  const served = await request(app).get(`/uploads/${fileName}`);
  assert.equal(served.status, 200);
  assert.match(served.headers["content-type"], /^image\/(png|jpeg|webp)/);
  assert.equal(served.headers["x-content-type-options"], "nosniff");

  removeNewPublicFiles(before);
});
