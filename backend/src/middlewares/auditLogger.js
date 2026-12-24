const pool = require("../config/db");

const SENSITIVE_KEYS = new Set([
  "password",
  "password_current",
  "password_new",
  "new_password",
  "token",
  "token_password",
  "nik",
  "nik_penerima",
  "no_kk",
]);

const MAX_STRING_LENGTH = 500;
const MAX_DETAILS_LENGTH = 4000;

function sanitizeValue(value, depth = 0) {
  if (value === null || value === undefined) return value;
  if (typeof value === "string") {
    return value.length > MAX_STRING_LENGTH
      ? `${value.slice(0, MAX_STRING_LENGTH)}...`
      : value;
  }
  if (typeof value === "number" || typeof value === "boolean") return value;
  if (value instanceof Date) return value.toISOString();
  if (Array.isArray(value)) {
    if (depth >= 3) return "[...]";
    return value.slice(0, 50).map((item) => sanitizeValue(item, depth + 1));
  }
  if (typeof value === "object") {
    if (value.fieldname || value.buffer) return "[file]";
    if (depth >= 3) return "[...]";
    const result = {};
    for (const [key, item] of Object.entries(value).slice(0, 50)) {
      result[key] = SENSITIVE_KEYS.has(key.toLowerCase())
        ? "[redacted]"
        : sanitizeValue(item, depth + 1);
    }
    return result;
  }
  return String(value);
}

function summarizeBody(body) {
  if (!body || typeof body !== "object") return body ?? null;
  const slim = Array.isArray(body) ? body.slice(0, 20) : body;
  const json = JSON.stringify(sanitizeValue(slim));
  return json.length > MAX_DETAILS_LENGTH
    ? json.slice(0, MAX_DETAILS_LENGTH)
    : json;
}

function shouldAudit(req, res) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return false;
  const user = req.user;
  if (!user || !["admin", "petugas"].includes(user.role)) return false;
  if (res.statusCode < 200 || res.statusCode >= 300) return false;
  if (
    req.originalUrl?.includes("/api/auth/login") ||
    req.originalUrl?.includes("/api/auth/register")
  )
    return false;
  return true;
}

function saveAudit(req, res) {
  const action = `${req.method} ${req.baseUrl || ""}${req.route?.path || req.path}`;
  const details = {
    params: req.params || {},
    query: req.query || {},
    body: summarizeBody(req.body),
  };

  return pool.query(
    `INSERT INTO admin_audit_logs
      (user_id, action, method, status_code, ip_address, user_agent, details)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      req.user.id,
      action.slice(0, 191),
      req.method,
      res.statusCode,
      req.ip?.slice(0, 45) || null,
      (req.get("user-agent") || "").slice(0, 255) || null,
      JSON.stringify(details),
    ],
  );
}

module.exports = function auditRequests() {
  return (req, res, next) => {
    if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();

    const originalEnd = res.end.bind(res);
    let ended = false;

    res.end = function patchedEnd(chunk, encoding, callback) {
      if (ended) return originalEnd(chunk, encoding, callback);
      ended = true;

      if (!shouldAudit(req, res)) {
        return originalEnd(chunk, encoding, callback);
      }

      saveAudit(req, res)
        .then(() => originalEnd(chunk, encoding, callback))
        .catch((error) => {
          console.error("Gagal menyimpan audit log:", error.message);
          originalEnd(chunk, encoding, callback);
        });
    };

    next();
  };
};
