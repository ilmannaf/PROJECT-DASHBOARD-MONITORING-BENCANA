import api from "./api";

export const getAuditLogs = ({ page = 1, limit = 20 } = {}) =>
  api.get("/audit-logs", { params: { page, limit } });
