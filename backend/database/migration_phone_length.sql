-- Migration: Perpanjang kolom nomor telepon dari VARCHAR(20) ke VARCHAR(30)
-- Alasan: nomor telepon bisa lebih panjang bila memakai format dengan
-- kode negara (+62), spasi, atau tanda hubung. Sebelumnya batas 20
-- karakter menyebabkan data terpotong atau gagal disimpan.
--
-- Jalankan SETELAH tabel sudah ada (mis. setelah setup.sql / migration_bidang3.sql).
-- Aman dijalankan ulang: tabel dan kolom sudah diperiksa.

ALTER TABLE reports
  MODIFY reporter_phone VARCHAR(30) NULL;

ALTER TABLE disaster_records
  MODIFY pemilik_phone VARCHAR(30) NULL,
  MODIFY sumber_info_phone VARCHAR(30) NULL;

ALTER TABLE bansos_proposals
  MODIFY phone_penerima VARCHAR(30) NULL;