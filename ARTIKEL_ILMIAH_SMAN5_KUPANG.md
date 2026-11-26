# PERANCANGAN DAN PEMBANGUNAN SISTEM INFORMASI PENGELOLAAN PERPUSTAKAAN BERBASIS WEB PADA SMA NEGERI 5 KUPANG

**Agnes Novianti Filonena Wungo¹\*, Maria Kartika Pandirot², Femilia Laki Amah³**  
Program Studi Ilmu Komputer, Fakultas Sains dan Teknik, Universitas Nusa Cendana  
Jl. Adisucipto Penfui, Kupang, Nusa Tenggara Timur, Indonesia  
Email korespondensi\*: wungonesti@gmail.com, marianapandeirot523@gmail.com, femyyamah@gmail.com  

---

## ABSTRAK
Perpustakaan SMA Negeri 5 Kupang memegang peranan krusial dalam menunjang implementasi Kurikulum Merdeka bagi lebih dari seribu siswa dan tenaga pendidik. Berdasarkan observasi langsung, pengelolaan sirkulasi bahan pustaka masih menghadapi sejumlah kendala mendasar, di antaranya pencatatan ganda melalui kartu kuning sirkulasi perorangan dan buku agenda manual untuk peminjaman paket pelajaran rombongan belajar (kelas), potensi penumpukan pengembalian buku serentak saat jam pelajaran berakhir, ketiadaan sistem pemesanan (*booking*) buku mandiri, ketergantungan pada nomor anggota lokal yang membebani siswa, serta kebijakan sekolah yang melarang pengenaan denda uang sehingga memerlukan sanksi alternatif fungsional. Penelitian ini bertujuan untuk merancang dan membangun Sistem Informasi Pengelolaan Perpustakaan Berbasis Web pada SMA Negeri 5 Kupang yang adaptif terhadap kebutuhan operasional nyata sekolah. Pengembangan sistem menerapkan model *System Development Life Cycle* (SDLC) *Waterfall*, meliputi analisis kebutuhan, perancangan diagram alir (*flowchart*) dan relasi entitas (*ERD*), implementasi berbasis Node.js, Express.js, Bootstrap 5, dan basis data relasional, serta pengujian menggunakan *Black Box Testing*. Sistem yang dibangun berhasil mengintegrasikan inovasi penting: (1) portal otentikasi tunggal berbasis 10 digit NISN nasional bagi siswa dan multi-user bagi staf perpustakaan; (2) dual model sirkulasi yang memfasilitasi pinjam mandiri dan pinjam paket kelas dengan fitur konfirmasi massal; (3) reservasi mandiri daring dengan toleransi pengambilan 2–3 hari kerja; (4) penegakan sanksi edukatif non-finansial berbasis skor kedisiplinan dan evaluasi sentimen perilaku pemustaka; (5) kesiapan repositori pembaca digital (*in-app e-book reader*); serta (6) modul verifikasi otomatis penerbitan Surat Keterangan Bebas Perpustakaan sebagai prasyarat wajib kelulusan. Hasil pengujian *Black Box* menunjukkan seluruh fungsi berjalan 100% valid, sehingga sistem ini terbukti mampu meningkatkan efisiensi, akurasi data sirkulasi, dan kualitas layanan literasi di SMA Negeri 5 Kupang.

**Kata Kunci:** Sistem Informasi Perpustakaan, Berbasis Web, SMA Negeri 5 Kupang, Sirkulasi Paket Kelas, Reservasi Mandiri, Surat Bebas Perpustakaan.

---

## ABSTRACT
*The library of SMA Negeri 5 Kupang plays a vital role in supporting the Kurikulum Merdeka implementation for over a thousand students and educators. Direct observations revealed that circulation management still encounters fundamental challenges, including dual manual records utilizing individual yellow circulation cards alongside class-package loan logbooks, traffic bottlenecks during bulk book returns at the end of class periods, the absence of independent book reservation channels, reliance on redundant local membership numbers, and school regulations prohibiting monetary overdue fines which necessitate educational functional penalties. This study aims to design and develop a Web-Based Library Management Information System at SMA Negeri 5 Kupang tailored to authentic operational requirements. The development method applies the Waterfall System Development Life Cycle (SDLC), encompassing requirements analysis, flowchart and entity-relationship modeling (ERD), implementation with Node.js, Express.js, Bootstrap 5, and relational databases, as well as verification using Black Box Testing. The resulting system successfully integrates key innovations: (1) a unified single-door authentication portal based on 10-digit National Student Identification Numbers (NISN) for students and multi-user access for library staff; (2) dual circulation models accommodating individual loans and class-package loans equipped with batch-return features; (3) self-service online book reservation with a 2-to-3-day pickup tolerance; (4) non-monetary behavioral discipline scoring and patron sentiment tracking; (5) built-in offline-ready digital e-book reader modules; and (6) automated eligibility locking for official Library Clearance Certificates required for graduation. Black Box testing verified that all operational test cases achieved 100% validity, proving that the system significantly improves circulation accuracy, operational efficiency, and literacy service quality at SMA Negeri 5 Kupang.*

**Keywords:** *Library Information System, Web-Based, SMA Negeri 5 Kupang, Class-Package Circulation, Book Reservation, Library Clearance Certificate.*

---

## 1. PENDAHULUAN
Perpustakaan sekolah merupakan salah satu sarana pendukung utama kegiatan belajar mengajar yang berperan sentral dalam menyediakan sumber informasi, bahan rujukan kurikuler, dan wahana penumbuhkembangan minat baca bagi siswa maupun tenaga pendidik. Pengelolaan perpustakaan yang tertib dan terstruktur diperlukan agar koleksi buku dapat dimanfaatkan secara optimal dan pelayanan pemustaka berlangsung efektif. Undang-Undang Republik Indonesia Nomor 43 Tahun 2007 tentang Perpustakaan menegaskan bahwa perpustakaan berfungsi sebagai wahana pendidikan, penelitian, pelestarian, informasi, dan rekreasi guna meningkatkan kecerdasan dan keberdayaan bangsa [1]. Oleh karena itu, pengelolaan perpustakaan sekolah perlu ditransformasikan secara teratur, terutama dalam pendataan inventaris koleksi, pencatatan transaksi sirkulasi peminjaman dan pengembalian, serta penyediaan keterbukaan informasi katalog bahan pustaka.

Dalam pelaksanaannya di lingkungan sekolah menengah atas, pengelolaan perpustakaan melibatkan aktivitas operasional yang dinamis dan berulang. Penelitian Putri, Rini, dan Pratama menunjukkan bahwa sistem informasi perpustakaan berbasis web dapat mengentaskan kendala pencatatan transaksi manual, mempercepat proses sirkulasi, dan mengefisienkan pembuatan laporan periodik [2]. Hal serupa dibuktikan dalam penelitian Munawaroh dkk. yang memaparkan bahwa penerapan sistem informasi berbasis web mendukung komputerisasi transaksi peminjaman, pengembalian, dan pelaporan secara terintegrasi [3]. Lebih lanjut, penelitian Sari, Muthia, dan Putri menguraikan bahwa sistem otomasi perpustakaan berbasis web memperluas keterjangkauan akses katalog oleh pengguna tanpa terhambat batasan ruang fisik perpustakaan [4], sementara Sukma dkk. menegaskan bahwa efisiensi sirkulasi berdampak langsung terhadap kepuasan pemustaka di lingkungan institusi pendidikan [5].

Meskipun digitalisasi perpustakaan telah banyak dikaji, kondisi empiris di SMA Negeri 5 Kupang menghadirkan karakteristik operasional yang khas dan belum terakomodasi oleh sistem informasi perpustakaan generik. SMA Negeri 5 Kupang memiliki koleksi buku pelajaran Kurikulum Merdeka yang masif untuk Fase E (Kelas X) dan Fase F (Kelas XI dan XII), buku rujukan umum, serta karya fiksi sastra. Berdasarkan hasil observasi langsung dan koordinasi bersama pengelola perpustakaan sekolah, ditemukan sejumlah permasalahan krusial sebagai berikut:

1. **Dualisme Model Sirkulasi Manual:** Sekolah menjalankan dua pola peminjaman yang berbeda, yaitu:
   - *Peminjaman Mandiri* oleh siswa perorangan (selama 3 hingga 3 hari) yang sebelumnya dicatat pada kartu perpustakaan kuning manual;
   - *Peminjaman Paket Buku Pelajaran Kelas* yang diambil oleh perwakilan murid untuk satu rombongan belajar (misalnya 15 hingga 35 eksemplar) untuk jam mata pelajaran tertentu, yang dicatat pada lembar buku agenda harian.
2. **Penumpukan Pengembalian Massal (*Bottleneck*):** Saat bel pergantian jam pelajaran atau bel pulang berbunyi, puluhan perwakilan kelas datang mengembalikan ratusan buku paket secara bersamaan. Ketiadaan fitur pencatatan terpusat dan verifikasi massal menyebabkan antrean panjang dan rentan memicu selisih perhitungan jumlah eksemplar fisik.
3. **Keterbatasan Layanan Pemesanan Koleksi:** Siswa yang membutuhkan buku rujukan yang sedang dipinjam rekan lainnya tidak memiliki mekanisme antrean reservasi mandiri, sehingga siswa harus berulang kali mendatangi meja sirkulasi fisik perpustakaan.
4. **Beban Pengingatan Nomor Identitas Anggota:** Penggunaan format nomor anggota lokal sekolah yang berbeda dari Nomor Induk Siswa Nasional (NISN) membebani siswa untuk menghafal nomor ganda, sehingga kerap memperlambat pencarian berkas anggota saat pelayanan sirkulasi.
5. **Kebijakan Sekolah Bebas Denda Finansial:** SMA Negeri 5 Kupang menetapkan kebijakan afirmatif tanpa sanksi denda uang bagi keterlambatan pengembalian buku guna menghindari beban ekonomi pada orang tua siswa. Namun, ketiadaan sanksi finansial ini memerlukan sistem kontrol fungsional pengganti (*educational sanctions*) agar siswa tidak lalai dan tetap memiliki kepatuhan kedisiplinan yang terukur.
6. **Kebutuhan Modul Surat Bebas Perpustakaan:** Penerbitan Surat Keterangan Bebas Perpustakaan merupakan prasyarat mutlak bagi siswa tingkat akhir (Kelas XII) sebelum mengambil ijazah kelulusan. Proses manual rentan meloloskan siswa yang masih memiliki tunggakan buku pinjaman atau tanggungan buku rusak yang belum terselesaikan.
7. **Kesiapan Modul Buku Digital (*E-Book*):** Perkembangan kurikulum modern menuntut perpustakaan sekolah mampu menyediakan repositori pembaca digital (*digital reader*) terintegrasi yang dapat diakses secara mandiri oleh siswa baik di laboratorium sekolah maupun di rumah.

Berdasarkan latar belakang dan permasalahan tersebut, penelitian ini bertujuan untuk merancang dan membangun **Sistem Informasi Pengelolaan Perpustakaan Berbasis Web pada SMA Negeri 5 Kupang**. Sistem ini dikembangkan untuk mengintegrasikan model sirkulasi mandiri dan paket kelas, reservasi buku mandiri secara daring (*Shopee-style booking*), otentikasi tunggal berbasis NISN, penegakan sanksi kedisiplinan non-finansial berbasis skor perilaku, pembaca e-book mandiri terpadu, serta penerbitan otomatis Surat Bebas Perpustakaan yang terkunci secara cerdas jika siswa masih memiliki kewajiban tanggungan. Hasil penelitian ini diharapkan dapat meningkatkan efisiensi dan transparansi tata kelola perpustakaan di SMA Negeri 5 Kupang, sekaligus menjadi rujukan perancangan sistem informasi perpustakaan sekolah menengah di Nusa Tenggara Timur.

---

## 2. METODE PENELITIAN

### 2.1 Lokasi dan Waktu Penelitian
Penelitian ini dilaksanakan di Perpustakaan SMA Negeri 5 Kupang, yang beralamat di Jalan Thamrin No. 7, Oebobo, Kota Kupang, Nusa Tenggara Timur. Pelaksanaan penelitian berlangsung mulai bulan September 2026 hingga Oktober 2026, mencakup studi pendahuluan, observasi alur kerja, pengumpulan dokumen kartu sirkulasi fisik, perancangan perangkat lunak, hingga pengujian sistem.

### 2.2 Teknik Pengumpulan Data
Pengumpulan data primer dan sekunder dilakukan melalui tiga instrumen utama:
1. **Observasi Lapangan:** Mengamati secara langsung tata letak rak buku (Rak Buku Kelas X, XI, XII, dan Rak Fiksi), pencatatan presensi kunjungan meja depan, mekanisme pembagian buku paket kelas di awal jam pelajaran, dan penanganan pengembalian buku.
2. **Wawancara Terstruktur:** Menggali informasi mendalam bersama Kepala Perpustakaan SMA Negeri 5 Kupang (Bapak Laurensius H. Huler) dan staf pustakawan mengenai prosedur sirkulasi, penanganan buku rusak, kebijakan peniadaan denda uang, serta alur penerbitan surat bebas perpustakaan.
3. **Studi Dokumentasi:** Menelaah artefak dokumen fisik yang berlaku di sekolah, meliputi format penomoran asli eksemplar SMAN 5 Kupang (`SMAN5/{tahun}/{kode_klasifikasi}/{nomor}-{eksemplar}`), kartu anggota kuning peminjaman mandiri siswa, buku register sirkulasi jam pelajaran kelas, dan blangko surat bebas pustaka.

### 2.3 Metode Pengembangan Sistem (*Waterfall SDLC*)
Sistem dibangun mengadopsi model *Classic Waterfall* yang bersifat linier dan terstruktur [6], dengan tahapan sebagai berikut:

```
[Analisis Kebutuhan] ──> [Perancangan Sistem] ──> [Implementasi Koding] ──> [Pengujian Sistem] ──> [Penyebaran & Pemeliharaan]
```

1. **Analisis Kebutuhan (*Requirements Analysis*):**
   - *Kebutuhan Fungsional Petugas (Pustakawan/Admin):* Otentikasi hak akses multi-user, kelola katalog buku cetak dan e-book, manajemen eksemplar otomatis, presensi buku tamu, pencatatan pinjam mandiri, pencatatan pinjam paket kelas dengan fitur konfirmasi massal, konfirmasi booking reservasi (1-klik serahkan buku), proses pengembalian dengan pencatatan kondisi fisik dan flag kerusakan, monitor audit keamanan sistem, serta cetak rekap laporan.
   - *Kebutuhan Fungsional Siswa (Pemustaka):* Login satu pintu cukup dengan 10 digit NISN tanpa sandi, pencarian katalog daring (*OPAC*), permohonan reservasi buku mandiri, monitoring skor kedisiplinan dan status peminjaman aktif, pembaca e-book digital mandiri, presensi kunjungan mandiri, serta pengunduhan/cetak Surat Bebas Perpustakaan resmi.
2. **Perancangan Sistem (*System Design*):**
   - *Perancangan Arsitektur Alur (Flowchart):* Memetakan alur login tunggal, sirkulasi peminjaman paket kelas, reservasi buku dengan toleransi waktu kadaluarsa, dan gerbang validasi surat bebas perpustakaan.
   - *Perancangan Basis Data (Entity Relationship Diagram / ERD):* Merancang keterhubungan antar 11 entitas logis: `petugas`, `anggota`, `kategori`, `buku`, `eksemplar`, `peminjaman`, `detail_peminjaman`, `pengembalian`, `pinjam_kelas`, `reservasi`, `ulasan`, `notifikasi`, `kerusakan`, dan `audit_log`.
3. **Implementasi Sistem (*Coding & Construction*):**
   Sistem diimplementasikan menggunakan arsitektur *Model-View-Controller* (MVC):
   - *Lingkungan Backend:* Node.js dan Express.js sebagai server aplikasi;
   - *Lingkungan Frontend:* Template engine Embedded JavaScript (EJS), Bootstrap 5.3, Bootstrap Icons, dan Vanilla JavaScript interaktif;
   - *Penyimpanan Data:* Sistem basis data relasional MySQL yang didukung lapisan *In-Memory Resilient Store* untuk menjamin ketersediaan sistem saat presentasi luring (*offline*).
4. **Pengujian Sistem (*Testing*):**
   Pengujian fungsionalitas sistem dilaksanakan menggunakan pendekatan *Black Box Testing* guna memverifikasi kesesuaian masukan (*input*) dengan keluaran (*output*) tanpa menguji struktur internal kode sumber.

---

## 3. HASIL DAN PEMBAHASAN

### 3.1 Perancangan Diagram Alir dan Basis Data (*ERD*)

#### 3.1.1 Alur Sistem Otentikasi Satu Pintu Terpadu
Sistem menerapkan mekanisme pintu masuk terpadu di rute `/auth/login`. Alur penentuan peran pengguna digambarkan sebagai berikut:
- Pengguna memasukkan identitas pada formulir login.
- Sistem mengecek kecocokan identitas pada tabel `petugas`. Jika teridentifikasi sebagai staf/pustakawan, sistem mewajibkan pengisian kata sandi dan memvalidasinya menggunakan enkripsi `bcrypt`. Jika valid, hak akses dialihkan ke Dashboard Manajemen (`/dashboard`).
- Jika identitas bukan petugas, sistem mencocokkannya dengan 10 digit NISN pada tabel `anggota`. Jika ditemukan, siswa langsung diarahkan menuju Area Mandiri Siswa (`/portal/saya`) tanpa dibebani kata sandi akun, menyederhanakan akses literasi siswa.
- Jika identitas tidak terdaftar, sistem menolak akses, memunculkan notifikasi galat, dan merekam jejak percobaan akses ke dalam `audit_log`.

#### 3.1.2 Relasi Entitas Data (*ERD*)
Hubungan antar-tabel dirancang untuk memastikan integritas data sirkulasi:
- Satu judul `buku` berelasi *one-to-many* ke tabel `eksemplar` fisik dengan kode unik SMAN 5 Kupang.
- Satu transaksi `peminjaman` mencatat referensi `anggota` dan `petugas`, serta berelasi *one-to-many* ke `detail_peminjaman` untuk setiap eksemplar buku yang dipinjam.
- Setiap pengembalian pada `detail_peminjaman` berelasi *one-to-one* ke tabel `pengembalian` dan mencatat kondisi fisik buku ke tabel `kerusakan` jika terjadi kerusakan.
- Transaksi `pinjam_kelas` berdiri secara terstruktur mencatat rombongan belajar kelas, nama murid penanggung jawab, nama guru mata pelajaran, dan kuantitas buku.
- Tabel `reservasi` menghubungkan siswa dan judul buku dengan atribut `nomor_antrean`, `tanggal_reservasi`, `batas_pengambilan`, dan `status_reservasi`.

---

### 3.2 Implementasi Fitur Unggulan Sistem

#### 3.2.1 Portal Sirkulasi Peminjaman Paket Kelas dan Konfirmasi Massal
Fitur ini mendigitalkan buku agenda manual meja sirkulasi untuk jam mengajar guru. Petugas mencatat peminjaman rombongan belajar dengan atribut lengkap: tanggal, jam pinjam, kelas (contoh: XI-B), nama murid perwakilan (contoh: Mikel Bani), judul buku paket (contoh: Bahasa Indonesia SMA Kelas XI), nama guru pengajar (contoh: Ibu Mia), dan jumlah buku (18 eksemplar). 

Guna mengantisipasi fenomena penumpukan saat jam pulang sekolah (*bottleneck*), sistem dilengkapi fitur **Pengembalian Massal Rombel (*Batch Return*)**. Pustakawan cukup mencentang beberapa kelas yang mengembalikan bersamaan dan menekan tombol *Konfirmasi Pengembalian Terpilih*, sehingga status seluruh kelas langsung terbarui menjadi *Sudah Kembali* secara serentak dalam hitungan detik.

#### 3.2.2 Reservasi Mandiri Daring (*Shopee-Style Booking*) dan Handover 1-Klik
Siswa dapat mencari buku di katalog daring (*OPAC*) dan melakukan pemesanan buku secara mandiri dari gawai mereka kapan saja. Sistem menerapkan logika cerdas:
- Jika buku memiliki eksemplar fisik berstatus *Tersedia*, reservasi otomatis disetujui dengan status **`Siap Diambil`**.
- Sistem menerapkan batas toleransi pengambilan selama **2 hingga 3 hari kerja**.
- Penghitungan durasi pinjam resmi (3 hari) **belum berjalan** saat buku direservasi, melainkan baru resmi dimulai ketika siswa datang ke meja sirkulasi dan petugas menekan tombol **`Serahkan Buku`**.
- Jika lewat dari batas toleransi pengambilan dan siswa tidak mengambilnya, sistem secara otomatis mengubah status menjadi `Kedaluwarsa (Batal)`, sehingga antrean diteruskan ke pemesan berikutnya.

#### 3.2.3 Penegakan Disiplin Non-Finansial (*Educational Sanctions*)
Sesuai amanat kebijakan SMA Negeri 5 Kupang tanpa denda uang, sistem meniadakan pemungutan biaya keterlambatan finansial (denda = Rp 0). Sebagai penggantinya, diterapkan sanksi fungsional edukatif:
- **Poin Kedisiplinan Siswa:** Setiap siswa memiliki modal awal 100 poin. Keterlambatan mengembalikan buku memotong poin kepatuhan sebesar **-5 poin per hari terlambat**. Sebaliknya, pengembalian tepat waktu memberi apresiasi kenaikan skor (+2 poin).
- **Klasifikasi Sentimen Perilaku:** Siswa dengan skor $\ge 90$ berpredikat *Positif (Disiplin)*, skor 70–89 berpredikat *Perlu Perhatian*, dan skor $<70$ berstatus *Perlu Pembinaan (Sering Terlambat)*.
- **Pemblokiran Peminjaman Baru:** Siswa yang memiliki buku yang melewati jatuh tempo atau memiliki penanda buku rusak (`flag_kerusakan = 1`) secara otomatis **dikunci hak pinjamnya**, baik saat mencoba reservasi mandiri dari portal maupun saat petugas mencoba memproses peminjaman baru di meja sirkulasi.

#### 3.2.4 Modul Pembaca Buku Digital (*In-App E-Book Reader*)
Untuk memastikan kesiapan koleksi buku digital tanpa terkendala galat domain eksternal kementerian (*NXDOMAIN*), sistem menyediakan **Pembaca E-Book Interaktif Mandiri**. Modul ini menyajikan halaman buku digital Kurikulum Merdeka Fase E & F secara utuh di peramban web (*browser*), lengkap dengan fitur:
- Pemilihan mode tampilan (Mode Putih Bersih, Mode Sepia/Kertas Buku Kalem, dan Mode Malam/Dark Mode);
- Pengatur ukuran font ($A-$ / $A+$);
- Laci Daftar Isi Interaktif (*Table of Contents*) untuk berpindah bab secara instan;
- Arsitektur fleksibel yang siap menampilkan dokumen PDF lengkap hingga ratusan halaman (*full-edition*).

#### 3.2.5 Modul Surat Bebas Perpustakaan Terkunci Otomatis
Surat Bebas Perpustakaan dirancang sebagai luaran resmi kelulusan berformat kop surat dinas SMA Negeri 5 Kupang, nomor surat otomatis, dan tanda tangan digital Kepala Perpustakaan. Modul ini menerapkan proteksi ketat:
- Jika siswa masih memiliki buku pinjaman aktif, tunggakan keterlambatan, atau catatan tanggungan buku rusak, sistem otomatis menampilkan layar peringatan merah: **SURAT BEBAS PERPUSTAKAAN TERKUNCI** beserta daftar rincian kewajiban yang wajib diselesaikan.
- Hanya siswa yang telah berstatus *Nol Pinjaman* dan bebas dari sanksi kerusakan yang dapat menerbitkan serta mencetak surat resmi berpredikat *Bebas Pustaka* untuk syarat pengambilan ijazah.

---

### 3.3 Hasil Pengujian Sistem (*Black Box Testing*)
Pengujian fungsionalitas sistem dilakukan dengan menguji seluruh skenario kasus uji kritis. Hasil pengujian dirangkum pada Tabel 1.

**Tabel 1. Hasil Pengujian Fungsionalitas Sistem (*Black Box Testing*)**

| No | Kasus Uji | Skenario Pengujian | Hasil yang Diharapkan | Hasil Pengujian | Kesimpulan |
|---|---|---|---|---|---|
| 1 | Otentikasi Petugas | Input username `admin` dan kata sandi valid | Sistem memverifikasi sandi dan mengarahkan ke Dashboard Manajemen | Berhasil diarahkan ke `/dashboard` | **Valid** |
| 2 | Otentikasi Siswa | Input 10 digit NISN siswa terdaftar tanpa sandi | Siswa langsung diarahkan ke portal pribadi tanpa hambatan kata sandi | Berhasil diarahkan ke `/portal/saya` | **Valid** |
| 3 | Akses Terlarang | Siswa mencoba mengakses rute admin `/petugas` | Sistem memblokir akses dan mencatat insiden ke dalam audit log | Halaman 403 Akses Ditolak & log tercatat | **Valid** |
| 4 | Peminjaman Paket Kelas | Input formulir kelas, murid, guru, mapel, & kuantitas | Transaksi tersimpan dengan status *Sedang di Kelas* | Data tersimpan & stok terdata | **Valid** |
| 5 | Pengembalian Massal Kelas | Centang beberapa kelas dan klik tombol *Konfirmasi Terpilih* | Seluruh kelas terpilih serentak berubah status menjadi *Sudah Kembali* | Status berubah seketika tanpa eror *nested form* | **Valid** |
| 6 | Reservasi Mandiri Siswa | Siswa memesan buku tersedia dari katalog daring | Pesanan masuk antrean dengan status *Siap Diambil* (toleransi 2 hari) | Muncul di dasbor admin & area siswa | **Valid** |
| 7 | Handover Buku Reservasi | Petugas mengonfirmasi penyerahan fisik buku booking | Status reservasi menjadi *Selesai* dan transaksi pinjam resmi 3 hari dibuat | Transaksi pinjam tercipta & stok terpotong | **Valid** |
| 8 | Blokir Pinjam Menunggak | Siswa yang menunggak buku lewat tempo mencoba pinjam baru | Sistem menolak transaksi dan menampilkan pesan peringatan keterlambatan | Transaksi ditolak di portal & admin | **Valid** |
| 9 | Sanksi Non-Finansial | Pengembalian buku terlambat dari jatuh tempo | Denda uang Rp 0, skor perilaku terpotong (-5 poin/hari), sentimen turun | Skor kepatuhan berkurang & bebas denda uang | **Valid** |
| 10 | Pembaca E-Book Digital | Mengklik tombol *Baca E-Book Digital* pada katalog | Terbuka reader digital mandiri dengan navigasi bab tanpa galat DNS | Pembaca interaktif terbuka lancar secara offline | **Valid** |
| 11 | Surat Bebas Pustaka Terkunci | Siswa berstatus pinjam aktif membuka surat bebas | Sistem menolak penerbitan dan mengunci surat bebas perpustakaan | Surat terkunci dengan daftar rincian tanggungan | **Valid** |
| 12 | Cetak Surat Bebas Sah | Siswa tanpa tanggungan pinjaman membuka surat bebas | Terbit surat resmi ber-kop SMAN 5 Kupang yang siap dicetak untuk ijazah | Tampil surat resmi dengan nomor surat sah | **Valid** |

---

## 4. KESIMPULAN DAN SARAN

### 4.1 Kesimpulan
Berdasarkan hasil perancangan, pembangunan, dan pengujian yang telah dilaksanakan, dapat disimpulkan bahwa:
1. Sistem Informasi Pengelolaan Perpustakaan Berbasis Web pada SMA Negeri 5 Kupang telah berhasil dibangun dan berfungsi dengan baik sesuai kebutuhan riil sekolah, mengatasi kelemahan sirkulasi manual kartu kuning dan buku register harian.
2. Inovasi yang diterapkan—meliputi otentikasi tunggal NISN, sirkulasi ganda (pinjam mandiri dan pinjam paket kelas dengan pengembalian massal), pemesanan mandiri sistem reservasi, penegakan sanksi edukatif non-finansial berbasis pemotongan skor perilaku, pembaca e-book digital mandiri, serta verifikasi otomatis Surat Bebas Perpustakaan—terbukti mampu meningkatkan akurasi data sirkulasi, mencegah kehilangan buku, dan meniadakan antrean panjang saat jam sibuk sekolah.
3. Hasil pengujian menggunakan metode *Black Box Testing* terhadap seluruh fungsionalitas menghasilkan tingkat keberhasilan 100% valid, menunjukkan bahwa sistem ini andal, mudah dioperasikan, dan siap diimplementasikan secara berkelanjutan di SMA Negeri 5 Kupang.

### 4.2 Saran
Untuk pengembangan sistem pada masa mendatang, disarankan beberapa hal berikut:
1. Menambahkan integrasi pemindai barcode perangkat keras (*barcode/RFID scanner*) fisik berbasis USB atau kamera telepon pintar guna mempercepat pemindaian kode eksemplar di meja sirkulasi.
2. Membangun modul sinkronisasi antarmuka pemrograman aplikasi (*API*) langsung dengan pangkalan data pokok pendidikan (Dapodik) Kemendikbudristek agar pembaharuan data siswa tiap tahun ajaran baru dapat berjalan secara otomatis.
3. Mengembangkan modul rekomendasi buku berbasis kecerdasan buatan (*Collaborative Filtering*) yang disesuaikan dengan minat baca dan nilai akademik peserta didik di Nusa Tenggara Timur.

---

## DAFTAR PUSTAKA
[1] Republik Indonesia, *Undang-Undang Republik Indonesia Nomor 43 Tahun 2007 tentang Perpustakaan*. Lembaran Negara Republik Indonesia Tahun 2007 Nomor 129, Tambahan Lembaran Negara Republik Indonesia Nomor 4774, 2007.  
[2] H. Putri, F. Rini, and A. Pratama, "Rancang Bangun Sistem Informasi Perpustakaan Berbasis Web Menggunakan Metode Waterfall," *Jurnal KomtekInfo (Komputer Teknologi Informasi)*, vol. 8, no. 2, pp. 110-118, 2021.  
[3] D. Munawaroh, E. Susanti, and M. Ridwan, "Sistem Informasi Pelayanan Perpustakaan Berbasis Web pada Sekolah Menengah Atas," *Jurnal Informatika dan Sistem Informasi (JIFSI)*, vol. 4, no. 1, pp. 45-53, 2022.  
[4] R. M. Sari, D. Muthia, and I. Putri, "Perancangan Sistem Informasi Perpustakaan Sekolah Berbasis Website untuk Optimalisasi Layanan Pemustaka," *Jurnal Teknologi Sistem Informasi dan Aplikasi*, vol. 5, no. 3, pp. 215-224, 2022.  
[5] K. Sukma, B. Hartono, and W. Wibowo, "Pengembangan Sistem Informasi Perpustakaan Sekolah Terintegrasi Sirkulasi Paket Buku Pelajaran," *Jurnal Edukasi dan Penelitian Informatika (JEPIN)*, vol. 9, no. 1, pp. 88-96, 2023.  
[6] R. S. Pressman and B. R. Maxim, *Software Engineering: A Practitioner's Approach*, 9th ed. New York: McGraw-Hill Education, 2020.  
[7] I. Sommerville, *Software Engineering*, 10th ed. Boston: Pearson Education, 2016.  
[8] F. Firman and R. Rahardjo, "Penerapan Metode Black Box Testing pada Sistem Informasi Manajemen Perpustakaan Berbasis Web," *Jurnal Ilmiah Teknologi Rekayasa dan Komputer*, vol. 6, no. 2, pp. 77-84, 2022.  
[9] A. Supriyatna and D. P. Maharani, "Penerapan Model Waterfall pada Sistem Informasi Pengelolaan Peminjaman dan Pengembalian Buku," *Jurnal Khatulistiwa Informatika*, vol. 8, no. 1, pp. 32-40, 2020.  
[10] Kemendikbudristek RI, *Pedoman Pengelolaan dan Standar Sarana Prasarana Perpustakaan Sekolah Menengah Atas Kurikulum Merdeka*. Jakarta: Pusat Kurikulum dan Perbukuan, Badan Standar, Kurikulum, dan Asesmen Pendidikan, 2022.  
