-- Migration: memastikan bansos_proposals.nama_penerima bertipe teks (VARCHAR),
-- bukan angka. Nama penerima bersifat teks dan tidak boleh dipaksa tipe integer.
-- Kolom sengaja boleh NULL (tidak wajib diisi saat usulan dibuat).
-- Aman dijalankan ulang: MODIFY ke tipe yang sama tidak mengubah data.

ALTER TABLE bansos_proposals
  MODIFY nama_penerima VARCHAR(150) NULL;