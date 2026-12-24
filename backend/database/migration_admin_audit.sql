-- Migration: audit log aksi admin/petugas
-- Jalankan sekali pada database yang sudah ada (MySQL Workbench/HeidiSQL),
-- atau: mysql -u USER -p DATABASE < backend/database/migration_admin_audit.sql

CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  action VARCHAR(191) NOT NULL,
  method VARCHAR(10) NOT NULL,
  status_code INT NOT NULL,
  ip_address VARCHAR(45),
  user_agent VARCHAR(255),
  details JSON,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;