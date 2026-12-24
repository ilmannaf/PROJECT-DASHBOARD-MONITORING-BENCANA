const pool = require("../config/db");

exports.getAuditLogs = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 20, 1),
      100,
    );
    const offset = (page - 1) * limit;

    const [[{ total }]] = await pool.query(
      "SELECT COUNT(*) AS total FROM admin_audit_logs",
    );

    const [rows] = await pool.query(
      `SELECT a.id, a.action, a.method, a.status_code, a.ip_address, a.user_agent,
              a.details, a.created_at, u.name AS user_name, u.email AS user_email
       FROM admin_audit_logs a
       LEFT JOIN users u ON u.id = a.user_id
       ORDER BY a.id DESC
       LIMIT ? OFFSET ?`,
      [limit, offset],
    );

    res.json({
      data: rows,
      meta: { page, limit, total: Number(total) },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil audit log" });
  }
};
