-- ============================================
-- Schema Database: Sistem Kebencanaan BPBD Kota Semarang
-- File ini hanya berisi struktur tabel (tanpa seed data)
-- ============================================

USE sistem_kebencanaan;

-- Tabel USERS
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'petugas', 'pelapor') NOT NULL DEFAULT 'petugas',
  wilayah VARCHAR(100),
  bio TEXT,
  status ENUM('on_duty', 'off_duty', 'resting') DEFAULT 'on_duty',
  photo_url VARCHAR(500),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabel POSKO
CREATE TABLE posko (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  address VARCHAR(255)
);

-- Tabel REPORTS (laporan bencana dari publik)
CREATE TABLE reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tracking_code VARCHAR(20) NOT NULL UNIQUE,
  reporter_user_id INT,
  reporter_name VARCHAR(100) NOT NULL,
  reporter_phone VARCHAR(30),
  disaster_type VARCHAR(50) NOT NULL,
  description TEXT,
  photo_url VARCHAR(255),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  address VARCHAR(255),
  status ENUM('baru', 'diverifikasi', 'ditindaklanjuti', 'selesai') DEFAULT 'baru',
  assigned_to INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (reporter_user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel REPORT_LOGS (histori perubahan status laporan)
CREATE TABLE report_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  report_id INT NOT NULL,
  status_from VARCHAR(30),
  status_to VARCHAR(30) NOT NULL,
  note TEXT,
  updated_by INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (report_id) REFERENCES reports(id) ON DELETE CASCADE,
  FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel REPORT_PHOTOS (foto multiple max 5 per laporan)
CREATE TABLE report_photos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  report_id INT NOT NULL,
  photo_url VARCHAR(255) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (report_id) REFERENCES reports(id) ON DELETE CASCADE
);

-- Tabel ACTIVITIES (laporan kegiatan)
CREATE TABLE activities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  activity_date DATE NOT NULL,
  activity_time TIME DEFAULT NULL,
  location VARCHAR(150),
  documentation_url VARCHAR(255),
  created_by INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel INFO_BOARD (Papan Informasi)
CREATE TABLE info_board (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  info_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME DEFAULT NULL,
  location VARCHAR(200),
  description TEXT,
  is_active TINYINT(1) DEFAULT 1,
  created_by INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel DISASTER_RECORDS (pendataan bencana oleh petugas)
CREATE TABLE disaster_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  disaster_date DATE NOT NULL,
  disaster_time TIME NOT NULL,
  location VARCHAR(255) NOT NULL,
  kelurahan VARCHAR(100) NOT NULL,
  kecamatan VARCHAR(100) NOT NULL,
  pemilik VARCHAR(150),
  pemilik_phone VARCHAR(30),
  kronologi TEXT NOT NULL,
  korban TEXT,
  korban_ps INT,
  korban_md INT,
  korban_lb INT,
  korban_lr INT,
  terdampak_laki INT,
  terdampak_perempuan INT,
  terdampak_anak INT,
  terdampak_diffable INT,
  terdampak_lansia INT,
  terdampak_kk INT,
  kerugian TEXT,
  sumber_info_nama VARCHAR(100),
  sumber_info_phone VARCHAR(30),
  photos JSON,
  created_by INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel INVENTORY_ITEMS (logistik & peralatan)
CREATE TABLE inventory_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category ENUM('logistik', 'peralatan', 'p3k') NOT NULL,
  item_condition ENUM('baik', 'rusak', 'perlu_maintenance') DEFAULT 'baik',
  quantity INT NOT NULL DEFAULT 0,
  unit VARCHAR(20),
  posko_id INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (posko_id) REFERENCES posko(id) ON DELETE SET NULL
);

-- Tabel VEHICLES (kesiapan kendaraan)
CREATE TABLE vehicles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  plate_number VARCHAR(20) NOT NULL UNIQUE,
  type VARCHAR(50),
  status ENUM('siap', 'maintenance', 'rusak') DEFAULT 'siap',
  last_service_date DATE,
  posko_id INT,
  FOREIGN KEY (posko_id) REFERENCES posko(id) ON DELETE SET NULL
);

-- Tabel LOGIN_HISTORY (histori login admin)
CREATE TABLE login_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  login_time DATETIME DEFAULT CURRENT_TIMESTAMP,
  ip_address VARCHAR(45),
  device_info VARCHAR(255),
  success TINYINT(1) DEFAULT 1,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabel WATER_DISTRIBUTIONS (Pendistribusian Air Bersih)
CREATE TABLE water_distributions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  distribution_date DATE NOT NULL,
  kelurahan VARCHAR(100) NOT NULL,
  kecamatan VARCHAR(100) NOT NULL,
  location_address VARCHAR(255) NOT NULL,
  latitude DECIMAL(10, 6),
  longitude DECIMAL(11, 6),
  amount_liters INT NOT NULL DEFAULT 0,
  tank_truck_count INT NOT NULL DEFAULT 1,
  documentation_photo VARCHAR(255),
  total_supply INT NOT NULL DEFAULT 0,
  notes TEXT,
  status ENUM('selesai', 'dalam_proses', 'dibatalkan') DEFAULT 'selesai',
  created_by INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel WATER SUPPLY SETTINGS
CREATE TABLE water_supply_settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  total_supply INT NOT NULL DEFAULT 0,
  updated_by INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel SMAB (Satuan Pendidikan Aman Bencana)
CREATE TABLE smab_locations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_sekolah VARCHAR(200) NOT NULL,
  kecamatan VARCHAR(100) NOT NULL,
  ancaman_bencana VARCHAR(255),
  tahun_pembentukan YEAR,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_by INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel KATANA (FPRB Kelurahan)
CREATE TABLE katana_locations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kelurahan VARCHAR(150) NOT NULL,
  kecamatan VARCHAR(100) NOT NULL,
  pembentukan VARCHAR(30),
  ancaman_bencana VARCHAR(255),
  sumber_dana VARCHAR(150),
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_by INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel BANTUAN LANGSUNG TUNAI (BLT / BTT)
CREATE TABLE btt_penerima (
  id INT AUTO_INCREMENT PRIMARY KEY,
  btt_id INT NOT NULL DEFAULT 1,
  nama_penerima VARCHAR(150) NOT NULL,
  no_kk VARCHAR(30),
  nik VARCHAR(30),
  jenis_bencana VARCHAR(150) NOT NULL,
  tanggal_kejadian DATE NOT NULL,
  alamat TEXT NOT NULL,
  kategori_kerusakan TEXT,
  kerusakan TEXT,
  status_pendanaan ENUM('belum_cair', 'cair', 'tidak_cair') NOT NULL DEFAULT 'belum_cair',
  tanggal_pencairan DATE,
  persentase_kerusakan DECIMAL(5,2) DEFAULT 100,
  kelurahan VARCHAR(100),
  kecamatan VARCHAR(100),
  besaran_bantuan DECIMAL(15,2) NOT NULL DEFAULT 0,
  created_by INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- ============================================================
-- TABEL BIDANG 3: DISTRIBUSI BANTUAN
-- ============================================================

-- Tabel USULAN AIR BERSIH
CREATE TABLE air_bersih_proposals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  disaster_record_id INT NOT NULL,
  kelurahan VARCHAR(100) NOT NULL,
  kecamatan VARCHAR(100),
  usulan_description TEXT,
  status ENUM('pending', 'disetujui', 'ditolak', 'diproses', 'selesai') DEFAULT 'pending',
  bukti_dukung_url VARCHAR(500),
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (disaster_record_id) REFERENCES disaster_records(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel USULAN BANSOS
CREATE TABLE bansos_proposals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  disaster_record_id INT NOT NULL,
  kelurahan VARCHAR(100) NOT NULL,
  kecamatan VARCHAR(100),
  nama_penerima VARCHAR(150),
  nik_penerima VARCHAR(20),
  alamat_penerima TEXT,
  phone_penerima VARCHAR(30),
  usulan_description TEXT,
  surat_pengajuan_url VARCHAR(500),
  bukti_dukung_url VARCHAR(500),
  status ENUM('pending', 'diverifikasi', 'survey_dijadwalkan', 'sedang_survey', 'lolos_survey', 'tidak_lolos', 'proses_pencairan', 'selesai') DEFAULT 'pending',
  admin_notes TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (disaster_record_id) REFERENCES disaster_records(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel USULAN INFRASTRUKTUR
CREATE TABLE infrastruktur_proposals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  disaster_record_id INT NOT NULL,
  kelurahan VARCHAR(100) NOT NULL,
  kecamatan VARCHAR(100),
  usulan_description TEXT,
  status ENUM('pending', 'diverifikasi', 'survey_dijadwalkan', 'sedang_survey', 'lolos_survey', 'tidak_lolos', 'dalam_pengerjaan', 'selesai') DEFAULT 'pending',
  aset_milik_opd_lain BOOLEAN DEFAULT FALSE,
  opd_nama VARCHAR(150),
  bukti_dukung_url VARCHAR(500),
  admin_notes TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (disaster_record_id) REFERENCES disaster_records(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel SURVEY (untuk Bansos & Infrastruktur)
CREATE TABLE surveys (
  id INT AUTO_INCREMENT PRIMARY KEY,
  proposal_type ENUM('bansos', 'infrastruktur') NOT NULL,
  proposal_id INT NOT NULL,
  personil_id INT,
  surat_tugas_url VARCHAR(500),
  form_survey_url VARCHAR(500),
  survey_date DATE,
  hasil_survey ENUM('lolos', 'tidak_lolos') DEFAULT NULL,
  keterangan TEXT,
  foto_dokumentasi_url VARCHAR(500),
  status ENUM('dijadwalkan', 'sedang_survey', 'selesai') DEFAULT 'dijadwalkan',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (personil_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel STATUS HISTORY (Status Berjenjang)
CREATE TABLE status_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  proposal_type ENUM('bansos', 'infrastruktur', 'air_bersih', 'water_distribution') NOT NULL,
  proposal_id INT NOT NULL,
  status_from VARCHAR(50),
  status_to VARCHAR(50) NOT NULL,
  note TEXT,
  bukti_dukung_url VARCHAR(500),
  updated_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel AUDIT LOG (aksi admin/petugas)
CREATE TABLE admin_audit_logs (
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
);
