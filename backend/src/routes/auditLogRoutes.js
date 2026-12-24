const router = require("express").Router();
const { verifyToken, requireRole } = require("../middlewares/authMiddleware");
const { getAuditLogs } = require("../controllers/auditLogController");

router.use(verifyToken, requireRole("admin"));
router.get("/", getAuditLogs);

module.exports = router;
