-- Database Schema: Sistem Informasi Perpustakaan SMA Negeri 5 Kupang
-- Berdasarkan ERD Sistem Perpustakaan

CREATE DATABASE IF NOT EXISTS `perpustakaan_sma5` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `perpustakaan_sma5`;

-- 1. Tabel Petugas
CREATE TABLE IF NOT EXISTS `petugas` (
  `id_petugas` INT AUTO_INCREMENT PRIMARY KEY,
  `nama` VARCHAR(150) NOT NULL,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `peran` ENUM('Admin', 'Pustakawan', 'Kepala Perpustakaan') NOT NULL DEFAULT 'Pustakawan',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Tabel Anggota
CREATE TABLE IF NOT EXISTS `anggota` (
  `id_anggota` INT AUTO_INCREMENT PRIMARY KEY,
  `nomor_anggota` VARCHAR(50) NOT NULL UNIQUE,
  `nama` VARCHAR(150) NOT NULL,
  `email` VARCHAR(100),
  `no_telepon` VARCHAR(25),
  `alamat` TEXT,
  `status_keanggotaan` ENUM('Aktif', 'Non-Aktif', 'Ditangguhkan') NOT NULL DEFAULT 'Aktif',
  `tanggal_daftar` DATE NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Tabel Kategori
CREATE TABLE IF NOT EXISTS `kategori` (
  `id_kategori` INT AUTO_INCREMENT PRIMARY KEY,
  `nama_kategori` VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

-- 4. Tabel Buku
CREATE TABLE IF NOT EXISTS `buku` (
  `id_buku` INT AUTO_INCREMENT PRIMARY KEY,
  `id_kategori` INT,
  `isbn` VARCHAR(50),
  `judul` VARCHAR(255) NOT NULL,
  `pengarang` VARCHAR(255),
  `tahun_terbit` INT,
  `jumlah_buku` INT DEFAULT 0,
  `jumlah_tersedia` INT DEFAULT 0,
  `rating_rata_rata` DECIMAL(3,2) DEFAULT 0.00,
  `deskripsi` TEXT,
  `cover` VARCHAR(255),
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_kategori`) REFERENCES `kategori`(`id_kategori`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 5. Tabel Eksemplar
CREATE TABLE IF NOT EXISTS `eksemplar` (
  `id_eksemplar` INT AUTO_INCREMENT PRIMARY KEY,
  `id_buku` INT NOT NULL,
  `kode_eksemplar` VARCHAR(50) NOT NULL UNIQUE,
  `kondisi` ENUM('Baik', 'Rusak Ringan', 'Rusak Sedang', 'Rusak Berat', 'Hilang') NOT NULL DEFAULT 'Baik',
  `status_ketersediaan` ENUM('Tersedia', 'Dipinjam', 'Dipesan', 'Hilang', 'Dalam Perbaikan') NOT NULL DEFAULT 'Tersedia',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_buku`) REFERENCES `buku`(`id_buku`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 6. Tabel Kunjungan
CREATE TABLE IF NOT EXISTS `kunjungan` (
  `id_kunjungan` INT AUTO_INCREMENT PRIMARY KEY,
  `id_anggota` INT NOT NULL,
  `waktu` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `keperluan` VARCHAR(255) NOT NULL,
  FOREIGN KEY (`id_anggota`) REFERENCES `anggota`(`id_anggota`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 7. Tabel Reservasi
CREATE TABLE IF NOT EXISTS `reservasi` (
  `id_reservasi` INT AUTO_INCREMENT PRIMARY KEY,
  `id_anggota` INT NOT NULL,
  `id_buku` INT NOT NULL,
  `tanggal_reservasi` DATE NOT NULL,
  `batas_pengambilan` DATE NOT NULL,
  `nomor_antrean` INT NOT NULL DEFAULT 1,
  `status_reservasi` ENUM('Menunggu', 'Siap Diambil', 'Selesai', 'Dibatalkan') NOT NULL DEFAULT 'Menunggu',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_anggota`) REFERENCES `anggota`(`id_anggota`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`id_buku`) REFERENCES `buku`(`id_buku`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 8. Tabel Peminjaman
CREATE TABLE IF NOT EXISTS `peminjaman` (
  `id_peminjaman` INT AUTO_INCREMENT PRIMARY KEY,
  `id_anggota` INT NOT NULL,
  `id_petugas` INT,
  `tanggal_pinjam` DATE NOT NULL,
  `tanggal_jatuh_tempo` DATE NOT NULL,
  `status_peminjaman` ENUM('Dipinjam', 'Selesai', 'Terlambat') NOT NULL DEFAULT 'Dipinjam',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_anggota`) REFERENCES `anggota`(`id_anggota`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`id_petugas`) REFERENCES `petugas`(`id_petugas`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 9. Tabel Detail Peminjaman
CREATE TABLE IF NOT EXISTS `detail_peminjaman` (
  `id_detail` INT AUTO_INCREMENT PRIMARY KEY,
  `id_peminjaman` INT NOT NULL,
  `id_eksemplar` INT NOT NULL,
  `kondisi_saat_pinjam` VARCHAR(100) NOT NULL DEFAULT 'Baik',
  FOREIGN KEY (`id_peminjaman`) REFERENCES `peminjaman`(`id_peminjaman`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`id_eksemplar`) REFERENCES `eksemplar`(`id_eksemplar`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 10. Tabel Pengembalian
CREATE TABLE IF NOT EXISTS `pengembalian` (
  `id_pengembalian` INT AUTO_INCREMENT PRIMARY KEY,
  `id_detail` INT NOT NULL,
  `id_petugas` INT,
  `tanggal_kembali` DATE NOT NULL,
  `hari_terlambat` INT DEFAULT 0,
  `kondisi_saat_kembali` VARCHAR(100) NOT NULL DEFAULT 'Baik',
  `denda_keterlambatan` DECIMAL(10,2) DEFAULT 0,
  `total_denda` DECIMAL(10,2) DEFAULT 0,
  `status_denda` ENUM('Lunas', 'Belum Lunas', 'Bebas Denda') DEFAULT 'Lunas',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_detail`) REFERENCES `detail_peminjaman`(`id_detail`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`id_petugas`) REFERENCES `petugas`(`id_petugas`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 11. Tabel Kerusakan
CREATE TABLE IF NOT EXISTS `kerusakan` (
  `id_kerusakan` INT AUTO_INCREMENT PRIMARY KEY,
  `id_pengembalian` INT NOT NULL,
  `id_eksemplar` INT NOT NULL,
  `tingkat_kerusakan` ENUM('Ringan', 'Sedang', 'Berat', 'Hilang') NOT NULL,
  `deskripsi` TEXT,
  `biaya_ganti` DECIMAL(10,2) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_pengembalian`) REFERENCES `pengembalian`(`id_pengembalian`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`id_eksemplar`) REFERENCES `eksemplar`(`id_eksemplar`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 12. Tabel Ulasan
CREATE TABLE IF NOT EXISTS `ulasan` (
  `id_ulasan` INT AUTO_INCREMENT PRIMARY KEY,
  `id_buku` INT NOT NULL,
  `id_anggota` INT NOT NULL,
  `rating` INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  `komentar` TEXT,
  `tanggal_ulasan` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_buku`) REFERENCES `buku`(`id_buku`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`id_anggota`) REFERENCES `anggota`(`id_anggota`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 13. Tabel Notifikasi
CREATE TABLE IF NOT EXISTS `notifikasi` (
  `id_notifikasi` INT AUTO_INCREMENT PRIMARY KEY,
  `id_anggota` INT NOT NULL,
  `jenis_notifikasi` VARCHAR(100) NOT NULL,
  `pesan` TEXT NOT NULL,
  `waktu_kirim` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `status_kirim` ENUM('Terkirim', 'Dibaca', 'Pending') NOT NULL DEFAULT 'Terkirim',
  FOREIGN KEY (`id_anggota`) REFERENCES `anggota`(`id_anggota`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 14. Tabel Laporan
CREATE TABLE IF NOT EXISTS `laporan` (
  `id_laporan` INT AUTO_INCREMENT PRIMARY KEY,
  `id_petugas` INT,
  `jenis_laporan` VARCHAR(100) NOT NULL,
  `periode_awal` DATE NOT NULL,
  `periode_akhir` DATE NOT NULL,
  `tanggal_dibuat` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `keterangan` TEXT,
  FOREIGN KEY (`id_petugas`) REFERENCES `petugas`(`id_petugas`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 15. Tabel Peminjaman Paket Kelas (Jam Pelajaran / Jam Mengajar SMAN 5 Kupang)
CREATE TABLE IF NOT EXISTS `pinjam_kelas` (
  `id_pinjam_kelas` INT AUTO_INCREMENT PRIMARY KEY,
  `tanggal` DATE NOT NULL,
  `jam_pinjam` VARCHAR(10) NOT NULL DEFAULT '08:00',
  `nama_murid` VARCHAR(150) NOT NULL,
  `kelas` VARCHAR(20) NOT NULL,
  `judul_buku` VARCHAR(255) NOT NULL,
  `nama_guru` VARCHAR(150) NOT NULL,
  `jumlah` INT NOT NULL DEFAULT 1,
  `status` ENUM('Sedang Dipinjam di Kelas', 'Sudah Dikembalikan', 'Kurang/Ada Masalah') NOT NULL DEFAULT 'Sedang Dipinjam di Kelas',
  `waktu_kembali` DATETIME NULL,
  `catatan` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
