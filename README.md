# Sistem Informasi Perpustakaan SMA Negeri 5 Kupang

Aplikasi manajemen perpustakaan digital berbasis web yang dikembangkan menggunakan **Node.js**, **Express.js**, **MySQL**, dan **Bootstrap 5.3**. Sistem ini dibangun berdasarkan spesifikasi lengkap **ERD (Entity Relationship Diagram)** dan **Flowchart Sirkulasi Perpustakaan SMA Negeri 5 Kupang**.

---

## 🌟 Fitur Utama Sistem

### 1. Katalog & Manajemen Koleksi Buku
* **Kategori Buku**: Pengelompokan buku (Buku Pelajaran Kurikulum Merdeka, Sains, Teknologi, Sastra, Novel, dll.).
* **Katalog Buku (Master)**: Data bibliografi (Judul, Pengarang, ISBN, Tahun Terbit, Deskripsi/Sinopsis, Cover, Rating Bintang).
* **Eksemplar Fisik**: Setiap salinan fisik buku memiliki **Kode Eksemplar Unik / Barcode** (misal: `BK-001-A`, `BK-001-B`), pemantauan kondisi (Baik, Rusak Ringan, Rusak Berat, Hilang), serta status ketersediaan (Tersedia, Dipinjam, Dipesan, Dalam Perbaikan).

### 2. Manajemen Anggota & Cetak ID Card
* **Pendaftaran Siswa & Guru**: Nomor anggota otomatis (`ANG-2026-0001`), data kontak, alamat, dan status keanggotaan.
* **Cetak Kartu Anggota Digital**: Kartu perpustakaan resmi SMA Negeri 5 Kupang dengan barcode nomor anggota, siap print.
* **Riwayat Anggota**: Rekap histori peminjaman, reservasi, dan kehadiran kunjungan per anggota.

### 3. Sirkulasi Peminjaman & Pengembalian
* **Peminjaman Cepat**: Validasi batas maksimal peminjaman (3 buku), penentuan otomatis batas waktu jatuh tempo (default 3 hari), serta cetak struk bukti peminjaman.
* **Pengembalian & Denda**: Otomatisasi hitung hari terlambat dan tarif denda (Rp 1.000 / hari keterlambatan).
* **Pencatatan Kerusakan**: Jika buku dikembalikan dalam kondisi rusak atau hilang, sistem mencatat tingkat kerusakan (Ringan, Sedang, Berat, Hilang) dan nominal ganti rugi.

### 4. Antrean Reservasi Buku
* Pemesanan antrean buku bagi siswa jika stok buku fisik sedang habis dipinjam.
* Notifikasi ketersediaan dan tombol konversi langsung dari reservasi menjadi peminjaman saat buku kembali.

### 5. Presensi Kunjungan (Buku Tamu Digital)
* Presensi harian meja depan perpustakaan dan **Kiosk Presensi Mandiri** di portal siswa.
* Rekapitulasi jumlah pengunjung harian dan bulanan.

### 6. Ulasan & Rating Bintang
* Siswa dan guru dapat memberikan ulasan dan rating 1-5 bintang untuk buku yang telah dibaca.
* Rating rata-rata buku dihitung otomatis dan tampil di katalog publik.

### 7. Pusat Notifikasi
* Pengingat otomatis jatuh tempo peminjaman, informasi keterlambatan, dan status reservasi yang siap diambil.
* Tombol trigger pengingat massal otomatis untuk seluruh peminjam yang mendekati jatuh tempo.

### 8. Laporan & Rekapitulasi Resmi
* Filter laporan berdasarkan tanggal awal dan akhir.
* Jenis laporan: Peminjaman, Pengembalian & Denda, Kerusakan Buku, Kunjungan Anggota, dan Inventaris Buku.
* Tampilan cetak resmi dengan **Kop Surat Pemerintah Provinsi NTT & SMA Negeri 5 Kupang** serta kolom tanda tangan Kepala Perpustakaan.

### 9. Portal Siswa & OPAC Publik
* Antarmuka publik yang ramah pengguna untuk mencari katalog buku, melihat rating ulasan, mengecek ketersediaan buku fisik, dan presensi mandiri tanpa perlu login admin.

---

## 🗄️ Struktur Database (14 Entitas ERD)

Database MySQL `perpustakaan_sma5` mencakup 14 tabel:
1. `petugas` - Akun pengelola (Admin, Pustakawan, Kepala Perpustakaan)
2. `anggota` - Siswa dan guru
3. `kategori` - Klasifikasi buku
4. `buku` - Master data buku
5. `eksemplar` - Fisik salinan buku & barcode
6. `kunjungan` - Presensi buku tamu
7. `reservasi` - Antrean pemesanan buku
8. `peminjaman` - Transaksi peminjaman
9. `detail_peminjaman` - Item eksemplar yang dipinjam
10. `pengembalian` - Transaksi pengembalian & denda
11. `kerusakan` - Catatan buku rusak/hilang & denda ganti rugi
12. `ulasan` - Review & rating pembaca
13. `notifikasi` - Pemberitahuan & pengingat jatuh tempo
14. `laporan` - Log cetak dan rekapitulasi data

File skema SQL lengkap tersedia di: `database/schema.sql`.

---

## 🚀 Panduan Menjalankan Sistem

### 1. Prasyarat:
* **Node.js** (v18 ke atas) - *Sudah terinstal*
* **MySQL Server** (dapat menggunakan **XAMPP**, **Laragon**, atau MySQL Standalone)

### 2. Konfigurasi Database:
1. Buka aplikasi **XAMPP Control Panel** atau **Laragon**, lalu klik tombol **Start** pada modul **MySQL**.
2. Konfigurasi koneksi di file `.env` (secara default sudah disesuaikan dengan standar XAMPP/Laragon):
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=perpustakaan_sma5
   DB_PORT=3306
   ```

### 3. Menjalankan Aplikasi:
Buka PowerShell atau Command Prompt di folder proyek ini:
```bash
npm start
```
*(Atau gunakan `npm run dev` jika ingin mode pengembangan nodemon)*

> **Catatan:** Saat server pertama kali dijalankan, sistem akan **secara otomatis** membuat database `perpustakaan_sma5`, mengeksekusi seluruh 14 tabel dari `schema.sql`, dan mengisikan data awal (seeding) buku contoh, anggota siswa, kategori, dan akun petugas!

---

## 🔑 Akun Login Bawaan (Default Petugas)

| Peran | Username | Password |
| :--- | :--- | :--- |
| **Administrator** | `admin` | `admin123` |
| **Pustakawan** | `pustakawan` | `admin123` |
| **Kepala Perpustakaan** | `kepala` | `admin123` |

URL Akses:
* **Portal Publik / Siswa**: [http://localhost:3000/portal](http://localhost:3000/portal)
* **Login Petugas / Admin**: [http://localhost:3000/auth/login](http://localhost:3000/auth/login)
* **Dashboard Utama**: [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

---
© 2026 Perpustakaan SMA Negeri 5 Kupang.
