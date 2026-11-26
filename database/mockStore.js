const bcrypt = require('bcryptjs');
let realStudents = [];
try {
  realStudents = require('./realStudents.json');
} catch (e) {
  realStudents = [];
}

let realTeachers = [];
try {
  realTeachers = require('./realTeachers.json');
} catch (e) {
  realTeachers = [];
}

let realTendik = [];
try {
  realTendik = require('./realTendik.json');
} catch (e) {
  realTendik = [];
}

// Mock in-memory database store with initial seed data
const hashPassword = (pw) => bcrypt.hashSync(pw, 10);
const defaultHash = hashPassword('admin123');

const data = {
  petugas: [
    {
      id_petugas: 1,
      nama: 'Administrator Perpus',
      username: 'admin',
      alias: ['admin'],
      password: defaultHash,
      peran: 'Admin',
      jabatan: 'Administrator Sistem & IT',
      nip: '-',
      foto: '/uploads/petugas/default.png',
      created_at: new Date('2026-01-01')
    },
    {
      id_petugas: 2,
      nama: 'Laurensius H. Huler, S.Pd., MM',
      username: 'kepala',
      alias: ['laurensius', 'kepala'],
      password: defaultHash,
      peran: 'Kepala Perpustakaan',
      jabatan: 'Kepala Perpustakaan',
      nip: '196707121998011002',
      foto: '/uploads/petugas/foto-laurensius.png',
      created_at: new Date('2026-01-01')
    },
    {
      id_petugas: 3,
      nama: 'Maria Ermelinda Naru, SE',
      username: 'administrasi',
      alias: ['maria.naru', 'administrasi'],
      password: defaultHash,
      peran: 'Pustakawan',
      jabatan: 'Layanan Administrasi',
      nip: 'NIPPPK: 199502282025212070',
      foto: '/uploads/petugas/foto-maria-ermelinda.png',
      created_at: new Date('2026-01-01')
    },
    {
      id_petugas: 4,
      nama: 'Nobertus Wadu Mola, S.Sos',
      username: 'sirkulasi',
      alias: ['nobertus', 'sirkulasi', 'pustakawan'],
      password: defaultHash,
      peran: 'Pustakawan',
      jabatan: 'Layanan Sirkulasi',
      nip: 'NIPPPK: 197709082025211028',
      foto: '/uploads/petugas/foto-nobertus.png',
      created_at: new Date('2026-01-01')
    },
    {
      id_petugas: 5,
      nama: 'Ruben Djami',
      username: 'referensi',
      alias: ['ruben', 'referensi'],
      password: defaultHash,
      peran: 'Pustakawan',
      jabatan: 'Layanan Referensi',
      nip: '19700806201408001',
      foto: '/uploads/petugas/foto-ruben.png',
      created_at: new Date('2026-01-01')
    },
    {
      id_petugas: 6,
      nama: 'Maria Felisia Nay, SE',
      username: 'teknis',
      alias: ['maria.nay', 'teknis'],
      password: defaultHash,
      peran: 'Pustakawan',
      jabatan: 'Layanan Teknis',
      nip: 'NIPPPK: 199611202025212041',
      foto: '/uploads/petugas/foto-maria-felisia.png',
      created_at: new Date('2026-01-01')
    }
  ],
  kategori: [
    { id_kategori: 1, nama_kategori: 'Buku Mata Pelajaran' },
    { id_kategori: 2, nama_kategori: 'Fiksi' }
  ],
  anggota: [
    ...realStudents,
    ...realTeachers,
    ...realTendik
  ],
  buku: [
  {
    "id_buku": 1,
    "id_kategori": 1,
    "isbn": "978-602-488-821-3",
    "judul": "Matematika Tingkat Lanjut untuk SMA/MA Kelas XI (Fase F)",
    "pengarang": "Budi Usodo & Kurniawati",
    "penerbit": "Mediatama",
    "nomor_panggil": "510.7 USO m",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku teks utama Matematika Tingkat Lanjut SMA/MA Kelas XI Fase F berbasis riset dan pendekatan deep learning terbitan Mediatama.",
    "cover": "/uploads/covers/cover-matematika-lanjut-xi.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak & E-Book",
    "link_ebook": "/portal/baca"
  },
  {
    "id_buku": 2,
    "id_kategori": 1,
    "isbn": "978-602-244-325-6",
    "judul": "Informatika untuk SMA Kelas X",
    "pengarang": "Mushthofa, dkk.",
    "penerbit": "Kemendikbudristek RI",
    "nomor_panggil": "004.6 PUS i",
    "lokasi_rak": "Rak Buku Kelas X",
    "tahun_terbit": 2021,
    "jumlah_buku": 4,
    "jumlah_tersedia": 3,
    "rating_rata_rata": "4.80",
    "deskripsi": "Dasar-dasar ilmu komputasi, algoritma pemrograman, dan jaringan komputer bagi siswa SMA kelas X.",
    "cover": "/uploads/covers/cover-informatika-kemendikbud-x.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak & E-Book",
    "link_ebook": "/portal/baca"
  },
  {
    "id_buku": 3,
    "id_kategori": 1,
    "isbn": "978-602-488-823-7",
    "judul": "Fisika untuk SMA/MA Kelas XI (Fase F)",
    "pengarang": "Meyla Widya Utami & Firda Reza Agustina",
    "penerbit": "Mediatama",
    "nomor_panggil": "530.1 UTA f",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku teks Fisika SMA/MA Kelas XI Fase F Kurikulum Merdeka terbitan Mediatama berbasis riset laboratorium fisika terpadu.",
    "cover": "/uploads/covers/cover-fisika-mediatama-xi.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak & E-Book",
    "link_ebook": "/portal/baca"
  },
  {
    "id_buku": 6,
    "id_kategori": 1,
    "isbn": "978-623-288-901-2",
    "judul": "Kimia untuk SMA/MA Kelas X (Fase E)",
    "pengarang": "Siti Sholikhah & Ika Uswatun Hasanah",
    "penerbit": "Mediatama",
    "nomor_panggil": "540 SHO k",
    "lokasi_rak": "Rak Buku Kelas X",
    "tahun_terbit": 2023,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku teks pembelajaran Kimia SMA Kelas X Fase E berbasis riset dan pendekatan deep learning terbitan Mediatama.",
    "cover": "/uploads/covers/cover-kimia-x.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak & E-Book",
    "link_ebook": "/portal/baca"
  },
  {
    "id_buku": 7,
    "id_kategori": 1,
    "isbn": "978-623-288-905-0",
    "judul": "Ekonomi untuk SMA/MA Kelas X (Fase E)",
    "pengarang": "Diana Uyun Rahmawati & Sari Dwi Astuti",
    "penerbit": "Mediatama",
    "nomor_panggil": "330 RAH e",
    "lokasi_rak": "Rak Buku Kelas X",
    "tahun_terbit": 2023,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.75",
    "deskripsi": "Buku pelajaran Ekonomi Fase E Kelas X memuat materi literasi keuangan digital, sistem pembayaran, dan aktivitas ekonomi.",
    "cover": "/uploads/covers/cover-ekonomi-x.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak & E-Book",
    "link_ebook": "/portal/baca"
  },
  {
    "id_buku": 8,
    "id_kategori": 1,
    "isbn": "978-602-232-841-4",
    "judul": "MAPS Ilmu Pengetahuan Alam untuk SMA/MA Kelas X",
    "pengarang": "Khairizar Sapwan, Lenny Sinaga, Septi Indah Pratiwi",
    "penerbit": "Masmedia",
    "nomor_panggil": "500 SAP i",
    "lokasi_rak": "Rak Buku Kelas X",
    "tahun_terbit": 2022,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku Masmedia Applicative and Progressive Series (MAPS) IPA Terpadu Kelas X memuat dimensi profil kelulusan.",
    "cover": "/uploads/covers/cover-ipa-masmedia-x.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 9,
    "id_kategori": 1,
    "isbn": "978-623-288-912-8",
    "judul": "Pendidikan Pancasila untuk SMA/MA/SMK Kelas X (Fase E)",
    "pengarang": "Nur Fitriyani & Istiana Nen Arienti",
    "penerbit": "Mediatama",
    "nomor_panggil": "320.5 FIT p",
    "lokasi_rak": "Rak Buku Kelas X",
    "tahun_terbit": 2023,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.90",
    "deskripsi": "Buku teks utama Pendidikan Pancasila Kurikulum Merdeka untuk SMA/MA/SMK Kelas X Fase E.",
    "cover": "/uploads/covers/cover-pancasila-x.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 10,
    "id_kategori": 1,
    "isbn": "978-623-288-920-3",
    "judul": "Koding dan Kecerdasan Artifisial (KA) Kelas X (Fase E)",
    "pengarang": "Rudy Setiawan & Linda Marwati",
    "penerbit": "Mediatama",
    "nomor_panggil": "006.3 SET k",
    "lokasi_rak": "Rak Buku Kelas X",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.95",
    "deskripsi": "Buku inovasi pembelajaran Koding dan Kecerdasan Artifisial (KA) untuk siswa SMA Kelas X Fase E.",
    "cover": "/uploads/covers/cover-koding-ai-x.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 11,
    "id_kategori": 1,
    "isbn": "978-623-288-918-0",
    "judul": "Sosiologi untuk SMA/MA Kelas X (Fase E)",
    "pengarang": "Abdul Rahman & Lia Candra Rufikasari",
    "penerbit": "Mediatama",
    "nomor_panggil": "301 RAH s",
    "lokasi_rak": "Rak Buku Kelas X",
    "tahun_terbit": 2023,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.70",
    "deskripsi": "Materi interaksi sosial, dinamika kelompok, dan keanekaragaman budaya masyarakat untuk SMA Kelas X.",
    "cover": "/uploads/covers/cover-sosiologi-x.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 12,
    "id_kategori": 1,
    "isbn": "978-623-288-916-6",
    "judul": "Geografi untuk SMA/MA Kelas X (Fase E)",
    "pengarang": "Moh. Gamal Rindarjono & Widhi Kurniawan Aprianto",
    "penerbit": "Mediatama",
    "nomor_panggil": "910 RIN g",
    "lokasi_rak": "Rak Buku Kelas X",
    "tahun_terbit": 2023,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.75",
    "deskripsi": "Pemetaan konsep geosfer, sistem informasi geografis, dan mitigasi bencana alam untuk siswa Kelas X.",
    "cover": "/uploads/covers/cover-geografi-x.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 13,
    "id_kategori": 1,
    "isbn": "978-602-232-850-6",
    "judul": "MAPS Lively English for Senior High School Grade X",
    "pengarang": "Anna Elyruspika Sipayung",
    "penerbit": "Masmedia",
    "nomor_panggil": "420 SIP l",
    "lokasi_rak": "Rak Buku Kelas X",
    "tahun_terbit": 2022,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku Bahasa Inggris komunikatif dan kontekstual untuk siswa SMA Grade X terbitan Masmedia.",
    "cover": "/uploads/covers/cover-english-x.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 14,
    "id_kategori": 1,
    "isbn": "978-602-244-380-5",
    "judul": "Ilmu Pengetahuan Alam untuk SMA Kelas X",
    "pengarang": "Ayuk Ratna Puspaningsih, dkk.",
    "penerbit": "Kemendikbudristek RI",
    "nomor_panggil": "500 PUS i",
    "lokasi_rak": "Rak Buku Kelas X",
    "tahun_terbit": 2021,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku teks utama Kurikulum Merdeka IPA (Fisika, Kimia, Biologi) Kelas X Kemendikbudristek RI.",
    "cover": "/uploads/covers/cover-ipa-kemendikbud-x.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 15,
    "id_kategori": 1,
    "isbn": "978-602-244-324-9",
    "judul": "Cerdas Cergas Berbahasa dan Bersastra Indonesia SMA Kelas X",
    "pengarang": "Fadillah Tri Aulia & Sefi Indra Gumilar",
    "penerbit": "Kemendikbudristek RI",
    "nomor_panggil": "410 AUL c",
    "lokasi_rak": "Rak Buku Kelas X",
    "tahun_terbit": 2021,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku teks utama Bahasa dan Sastra Indonesia Kurikulum Merdeka untuk siswa SMA/SMK Kelas X.",
    "cover": "/uploads/covers/cover-bahasa-indonesia-x.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 16,
    "id_kategori": 1,
    "isbn": "978-623-288-914-2",
    "judul": "Informatika untuk SMA/MA Kelas X (Fase E) - Mediatama",
    "pengarang": "Iman Ahmad Ihsanuddin & Desi Suryaningsih",
    "penerbit": "Mediatama",
    "nomor_panggil": "004.6 IHS i",
    "lokasi_rak": "Rak Buku Kelas X",
    "tahun_terbit": 2023,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku teks Informatika Fase E memuat materi berpikir komputasional, teknologi informasi, dan pemrograman.",
    "cover": "/uploads/covers/cover-informatika-mediatama-x.jpg",
    "created_at": "2026-10-26T12:22:46.898Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 17,
    "id_kategori": 1,
    "isbn": "978-602-244-862-4",
    "judul": "Informatika untuk SMA/MA Kelas XII",
    "pengarang": "Paulina H. Prima Rosa, dkk.",
    "penerbit": "Kemendikbudristek RI",
    "nomor_panggil": "004.07 ROS i",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2022,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku teks utama Informatika untuk SMA/MA Kelas XII terbitan Pusat Perbukuan Kemendikbudristek 2022.",
    "cover": "/uploads/covers/cover-informatika-kemendikbud-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 18,
    "id_kategori": 1,
    "isbn": "978-623-180-210-1",
    "judul": "Sejarah untuk SMA/MA Kelas XI",
    "pengarang": "Ratna Hapsari & M. Adil",
    "penerbit": "Penerbit Erlangga",
    "nomor_panggil": "959.8 HAP s",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2023,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku teks utama Sejarah SMA/MA Kelas XI Kurikulum Merdeka Revisi dengan pendekatan pembelajaran mendalam terbitan Erlangga.",
    "cover": "/uploads/covers/cover-sejarah-erlangga-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 19,
    "id_kategori": 1,
    "isbn": "978-602-488-825-1",
    "judul": "Kimia untuk SMA/MA Kelas XI (Fase F)",
    "pengarang": "Siti Sholikhah & Ika Uswatun Hasanah",
    "penerbit": "Mediatama",
    "nomor_panggil": "540 SHO k",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku teks Kimia SMA Kelas XI Fase F berbasis riset dan pendekatan deep learning terbitan Mediatama.",
    "cover": "/uploads/covers/cover-kimia-mediatama-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 20,
    "id_kategori": 1,
    "isbn": "978-602-488-831-2",
    "judul": "Sejarah untuk SMA/MA Kelas XI (Fase F)",
    "pengarang": "Musa Pelu & Esti Wulandari",
    "penerbit": "Mediatama",
    "nomor_panggil": "959.8 PEL s",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.75",
    "deskripsi": "Buku Sejarah SMA/MA Kelas XI Fase F terbitan Mediatama memuat dinamika pergerakan kebangsaan dan proklamasi kemerdekaan.",
    "cover": "/uploads/covers/cover-sejarah-mediatama-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 21,
    "id_kategori": 1,
    "isbn": "978-623-180-215-6",
    "judul": "Sosiologi untuk SMA/MA Kelas XI",
    "pengarang": "Kun Maryati, Juju Suryawati, Nina R. Suminar",
    "penerbit": "Penerbit Erlangga",
    "nomor_panggil": "301 MAR s",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2023,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku teks Sosiologi SMA/MA Kelas XI Kelompok Peminatan Kurikulum Merdeka Revisi terbitan Erlangga.",
    "cover": "/uploads/covers/cover-sosiologi-erlangga-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 22,
    "id_kategori": 1,
    "isbn": "978-623-180-220-0",
    "judul": "Seni Teater untuk SMA/MA Kelas XI (Jilid 2)",
    "pengarang": "T. Sapto Sayogo & Eka Permana",
    "penerbit": "Penerbit Erlangga",
    "nomor_panggil": "792 SAY s",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2023,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.70",
    "deskripsi": "Buku teks Seni Teater Jilid 2 untuk SMA/MA Kelas XI Kurikulum Merdeka Revisi terbitan Penerbit Erlangga.",
    "cover": "/uploads/covers/cover-seni-teater-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 23,
    "id_kategori": 1,
    "isbn": "978-602-488-820-6",
    "judul": "Matematika untuk SMA/MA Kelas XI (Fase F)",
    "pengarang": "Budi Usodo & Kurniawati",
    "penerbit": "Mediatama",
    "nomor_panggil": "510 USO m",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku teks Matematika Wajib SMA Kelas XI Fase F terbitan Mediatama dengan konsep arsitektur modern dan pendekatan deep learning.",
    "cover": "/uploads/covers/cover-matematika-mediatama-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 24,
    "id_kategori": 1,
    "isbn": "978-602-488-818-3",
    "judul": "Bahasa Inggris untuk SMA/MA Kelas XI (Fase F)",
    "pengarang": "Yuni Prihartanti & Risky Guswindari",
    "penerbit": "Mediatama",
    "nomor_panggil": "420 PRI b",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku teks Bahasa Inggris SMA Kelas XI Fase F Kurikulum Merdeka terbitan Mediatama berbasis literasi kontekstual.",
    "cover": "/uploads/covers/cover-bahasa-inggris-mediatama-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 25,
    "id_kategori": 1,
    "isbn": "978-602-488-829-9",
    "judul": "Geografi untuk SMA/MA Kelas XI (Fase F)",
    "pengarang": "Widhi Kurniawan Aprianto & Wahid Syahidin",
    "penerbit": "Mediatama",
    "nomor_panggil": "910 APR g",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku Geografi SMA Kelas XI Fase F Kurikulum Merdeka terbitan Mediatama memuat biosfer, antroposfer, dan dinamika kependudukan.",
    "cover": "/uploads/covers/cover-geografi-mediatama-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 26,
    "id_kategori": 1,
    "isbn": "978-602-244-678-2",
    "judul": "Pendidikan Agama Katolik dan Budi Pekerti untuk SMA/SMK Kelas XI",
    "pengarang": "Kementerian Agama & Kemendikbudristek RI",
    "penerbit": "Kemendikbudristek RI",
    "nomor_panggil": "282 KEM p",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2021,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.90",
    "deskripsi": "Buku teks utama Pendidikan Agama Katolik dan Budi Pekerti Kelas XI terbitan resmi Kemendikbudristek dan Kemenag RI.",
    "cover": "/uploads/covers/cover-agama-katolik-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 27,
    "id_kategori": 1,
    "isbn": "978-623-180-212-5",
    "judul": "Ekonomi untuk SMA/MA Kelas XI",
    "pengarang": "Alam S. & Aristanti W.",
    "penerbit": "Penerbit Erlangga",
    "nomor_panggil": "330 ALA e",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2023,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku teks Ekonomi SMA/MA Kelas XI Kelompok Mata Pelajaran Pilihan Kurikulum Merdeka Revisi terbitan Erlangga.",
    "cover": "/uploads/covers/cover-ekonomi-erlangga-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 28,
    "id_kategori": 1,
    "isbn": "978-602-244-672-0",
    "judul": "Sejarah untuk SMA/SMK Kelas XI",
    "pengarang": "Martina Safitry, Indah Wahyu Puji Utami, Zein Mufarrih Muktaf",
    "penerbit": "Kemendikbudristek RI",
    "nomor_panggil": "959.8 SAF s",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2021,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku teks utama Sejarah Kelas XI Kurikulum Merdeka Kemendikbudristek RI memuat pergerakan kebangsaan Indonesia.",
    "cover": "/uploads/covers/cover-sejarah-kemendikbud-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 29,
    "id_kategori": 1,
    "isbn": "978-602-244-668-3",
    "judul": "Bahasa Indonesia Tingkat Lanjut: Cakap Berbahasa dan Bersastra Indonesia SMA Kelas XI",
    "pengarang": "Rahmah Purwahida & Maman",
    "penerbit": "Kemendikbudristek RI",
    "nomor_panggil": "410 PUR b",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2021,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku teks utama Bahasa Indonesia Tingkat Lanjut untuk SMA Kelas XI Kurikulum Merdeka terbitan Kemendikbudristek RI.",
    "cover": "/uploads/covers/cover-b-indonesia-lanjut-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 30,
    "id_kategori": 1,
    "isbn": "978-602-427-106-0",
    "judul": "Bahasa Inggris untuk SMA/MA/SMK/MAK Kelas XI",
    "pengarang": "Mahrukh Bashir",
    "penerbit": "Kemendikbud RI",
    "nomor_panggil": "420 BAS b",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2017,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.75",
    "deskripsi": "Buku teks Bahasa Inggris SMA/MA/SMK Kelas XI Edisi Revisi Kemendikbud RI.",
    "cover": "/uploads/covers/cover-b-inggris-kemendikbud-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 31,
    "id_kategori": 1,
    "isbn": "978-602-244-863-2",
    "judul": "Bahasa Inggris Tingkat Lanjut SMA Kelas XI",
    "pengarang": "Rida Afrilyasanti, dkk.",
    "penerbit": "Kemendikbudristek RI",
    "nomor_panggil": "420 AFR b",
    "lokasi_rak": "Rak Buku Kelas XI",
    "tahun_terbit": 2021,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku teks utama Bahasa Inggris Tingkat Lanjut (Advanced English) untuk SMA Kelas XI Kurikulum Merdeka terbitan Kemendikbudristek RI.",
    "cover": "/uploads/covers/cover-b-inggris-lanjut-xi.jpg",
    "created_at": "2026-10-23T08:34:37.028Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 32,
    "id_kategori": 1,
    "isbn": "978-602-01-2940-2",
    "judul": "Seni Musik untuk SMA/MA Kelas XII (Fase F)",
    "pengarang": "Mirna Nurmala",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "780.7 NUR s",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku teks utama Seni Musik untuk SMA/MA Kelas XII Fase F Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-seni-musik-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 33,
    "id_kategori": 1,
    "isbn": "978-602-01-2941-9",
    "judul": "Geografi untuk SMA/MA Kelas XII (Fase F)",
    "pengarang": "Yuvenalis Anggi Aditya & Rizky Tifa Amalia",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "910.7 ADI g",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku teks utama Geografi SMA/MA Kelas XII Fase F Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-geografi-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 34,
    "id_kategori": 1,
    "isbn": "978-602-01-2942-6",
    "judul": "Seni Rupa untuk SMA/MA Kelas XII (Fase F)",
    "pengarang": "Muhammad Ihsan Maulana Januarizky",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "700.7 JAN s",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.82",
    "deskripsi": "Buku teks utama Seni Rupa untuk SMA/MA Kelas XII Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-seni-rupa-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 35,
    "id_kategori": 1,
    "isbn": "978-602-01-2943-3",
    "judul": "Bahasa Indonesia untuk SMA/MA/SMK/MAK Kelas XII",
    "pengarang": "Seni Handiyani",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "410.7 HAN b",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.86",
    "deskripsi": "Buku teks utama Bahasa Indonesia untuk SMA/MA/SMK/MAK Kelas XII Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-bahasa-indonesia-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak & E-Book",
    "link_ebook": "/portal/baca"
  },
  {
    "id_buku": 36,
    "id_kategori": 1,
    "isbn": "978-602-01-2944-0",
    "judul": "Pendidikan Agama Islam dan Budi Pekerti untuk SMA/MA/SMK/MAK Kelas XII",
    "pengarang": "Udin Wahyudin & Fathurrahman",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "297.07 WAH p",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.90",
    "deskripsi": "Buku teks Pendidikan Agama Islam dan Budi Pekerti untuk SMA/MA/SMK/MAK Kelas XII Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-agama-islam-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 37,
    "id_kategori": 1,
    "isbn": "978-602-01-2945-7",
    "judul": "Matematika Tingkat Lanjut untuk SMA/MA Kelas XII",
    "pengarang": "Maisuri Pratiwi Suwardy, Sukardi, Yarits Hanifan Fakhruddin",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "510.7 SUW m",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.88",
    "deskripsi": "Buku teks utama Matematika Tingkat Lanjut untuk SMA/MA Kelas XII Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-matematika-lanjut-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 38,
    "id_kategori": 1,
    "isbn": "978-602-01-2946-4",
    "judul": "Fisika untuk SMA/MA Kelas XII (Fase F)",
    "pengarang": "Ganis Sanhaji & Rani Nopriyanti",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "530.7 SAN f",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.84",
    "deskripsi": "Buku teks utama Fisika untuk SMA/MA Kelas XII Fase F Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-fisika-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 39,
    "id_kategori": 1,
    "isbn": "978-602-244-863-1",
    "judul": "Geografi untuk SMA/MA Kelas XII (Kemendikbud)",
    "pengarang": "Budi Handoyo",
    "penerbit": "Kemendikbudristek RI",
    "nomor_panggil": "910.7 HAN g",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2022,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.78",
    "deskripsi": "Buku teks utama Geografi untuk SMA/MA Kelas XII Kurikulum Merdeka terbitan Pusat Perbukuan Kemendikbudristek 2022.",
    "cover": "/uploads/covers/cover-geografi-kemendikbud-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 40,
    "id_kategori": 1,
    "isbn": "978-602-427-148-0",
    "judul": "Seni Budaya untuk SMA/MA/SMK/MAK Kelas XII Semester 2",
    "pengarang": "Sem Cornelyoes Bangun, dkk.",
    "penerbit": "Kementerian Pendidikan dan Kebudayaan",
    "nomor_panggil": "700.7 BAN s",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2018,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.75",
    "deskripsi": "Buku teks pelajaran Seni Budaya SMA/MA/SMK/MAK Kelas XII Semester 2 Edisi Revisi 2018 Kemendikbud.",
    "cover": "/uploads/covers/cover-seni-budaya-kemendikbud-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 41,
    "id_kategori": 1,
    "isbn": "978-602-01-2947-1",
    "judul": "Kimia untuk SMA/MA Kelas XII (Fase F)",
    "pengarang": "Rino Margayu",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "540.7 MAR k",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku teks utama Kimia untuk SMA/MA Kelas XII Fase F Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-kimia-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 42,
    "id_kategori": 1,
    "isbn": "978-602-01-2948-8",
    "judul": "Ekonomi untuk SMA/MA Kelas XII",
    "pengarang": "Bernadetta Aan Kuswaryanti",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "330.7 KUS e",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.82",
    "deskripsi": "Buku teks utama Ekonomi untuk SMA/MA Kelas XII Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-ekonomi-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 43,
    "id_kategori": 1,
    "isbn": "978-602-01-2949-5",
    "judul": "Sejarah untuk SMA/MA Kelas XII",
    "pengarang": "Wildan Insan Fauzi",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "959.807 FAU s",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.87",
    "deskripsi": "Buku teks utama Sejarah untuk SMA/MA Kelas XII Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-sejarah-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 44,
    "id_kategori": 1,
    "isbn": "978-602-244-864-8",
    "judul": "Bahasa Indonesia Tingkat Lanjut: Cakap Berbahasa dan Bersastra Indonesia SMA Kelas XII",
    "pengarang": "Rahmah Purwahida & Maman",
    "penerbit": "Kemendikbudristek RI",
    "nomor_panggil": "410.7 PUR b",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2022,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.84",
    "deskripsi": "Buku teks utama Bahasa Indonesia Tingkat Lanjut: Cakap Berbahasa dan Bersastra Indonesia untuk SMA Kelas XII Kemendikbudristek 2022.",
    "cover": "/uploads/covers/cover-b-indonesia-lanjut-kemendikbud-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 45,
    "id_kategori": 1,
    "isbn": "978-602-488-825-1",
    "judul": "Esensi PJOK (Pendidikan Jasmani, Olahraga, dan Kesehatan) untuk SMA/MA Kelas XII (Fase F)",
    "pengarang": "Agung Sudaryono & Khoirudin",
    "penerbit": "Mediatama",
    "nomor_panggil": "613.7 SUD e",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku teks Esensi PJOK untuk SMA/MA Kelas XII Fase F Kurikulum Merdeka berbasis riset terbitan Mediatama.",
    "cover": "/uploads/covers/cover-pjok-mediatama-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 46,
    "id_kategori": 1,
    "isbn": "978-602-01-2950-1",
    "judul": "Biologi untuk SMA/MA Kelas XII (Fase F)",
    "pengarang": "Elis Djubaedah & Sri Endang Purnami",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "570.7 DJU b",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.89",
    "deskripsi": "Buku teks utama Biologi untuk SMA/MA Kelas XII Fase F Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-biologi-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 47,
    "id_kategori": 1,
    "isbn": "978-602-01-2951-8",
    "judul": "Sosiologi untuk SMA/MA Kelas XII",
    "pengarang": "Ulfah Kurniawaty, Harni Marisa, Asia Nurul Fitri",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "301.07 KUR s",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.83",
    "deskripsi": "Buku teks utama Sosiologi untuk SMA/MA Kelas XII Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-sosiologi-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 48,
    "id_kategori": 1,
    "isbn": "978-602-244-865-5",
    "judul": "Pendidikan Pancasila dan Kewarganegaraan untuk SMA/SMK/MA Kelas XII",
    "pengarang": "Kemendikbudristek RI",
    "penerbit": "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi",
    "nomor_panggil": "320.507 KEM p",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2022,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.81",
    "deskripsi": "Buku teks Pendidikan Pancasila dan Kewarganegaraan untuk SMA/SMK/MA Kelas XII Kurikulum Merdeka Kemendikbudristek 2022.",
    "cover": "/uploads/covers/cover-pancasila-kemendikbud-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 49,
    "id_kategori": 1,
    "isbn": "978-602-01-2952-5",
    "judul": "Seni Rupa untuk SMA/MA Kelas XII (Edisi Khusus Pembelajaran Praktek)",
    "pengarang": "Muhammad Ihsan Maulana Januarizky",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "700.7 JAN s",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku teks Seni Rupa untuk SMA/MA Kelas XII Kurikulum Merdeka Edisi Khusus Pembelajaran Praktek Gerabah dan Kerajinan Tangan terbitan Grafindo.",
    "cover": "/uploads/covers/cover-seni-rupa-edisi-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 50,
    "id_kategori": 1,
    "isbn": "978-602-01-2953-2",
    "judul": "Pendidikan Agama Islam dan Budi Pekerti untuk SMA/MA/SMK/MAK Kelas XII (Edisi Khusus)",
    "pengarang": "Udin Wahyudin & Fathurrahman",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "297.07 WAH p",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.88",
    "deskripsi": "Buku Pendidikan Agama Islam dan Budi Pekerti untuk SMA/MA/SMK/MAK Kelas XII Kurikulum Merdeka Edisi Arsitektur dan Sejarah Islam terbitan Grafindo.",
    "cover": "/uploads/covers/cover-agama-islam-edisi-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 51,
    "id_kategori": 1,
    "isbn": "978-602-01-2954-9",
    "judul": "Fisika Robotika & Instrumentasi untuk SMA/MA Kelas XII",
    "pengarang": "Ganis Sanhaji & Rani Nopriyanti",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "530.7 SAN f",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.86",
    "deskripsi": "Buku Fisika untuk SMA/MA Kelas XII Kurikulum Merdeka Edisi Pengayaan Robotika, Komponen Elektronika, dan Fisika Modern terbitan Grafindo.",
    "cover": "/uploads/covers/cover-fisika-robotika-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 52,
    "id_kategori": 1,
    "isbn": "978-602-01-2955-6",
    "judul": "Biologi Floristika & Ekologi untuk SMA/MA Kelas XII",
    "pengarang": "Elis Djubaedah & Sri Endang Purnami",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "570.7 DJU b",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Buku Biologi untuk SMA/MA Kelas XII Kurikulum Merdeka Edisi Pengayaan Botani, Orkidaceae, dan Ekosistem Tropis terbitan Grafindo.",
    "cover": "/uploads/covers/cover-biologi-floristika-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 53,
    "id_kategori": 1,
    "isbn": "978-602-01-2956-3",
    "judul": "Bahasa Inggris untuk SMA/MA/SMK/MAK Kelas XII",
    "pengarang": "Windi Asariastika",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "420.7 ASA b",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.87",
    "deskripsi": "Buku teks utama Bahasa Inggris untuk SMA/MA/SMK/MAK Kelas XII Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-bahasa-inggris-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 54,
    "id_kategori": 1,
    "isbn": "978-602-01-2957-0",
    "judul": "Ekonomi Makro & Perdagangan Internasional untuk SMA/MA Kelas XII",
    "pengarang": "Bernadetta Aan Kuswaryanti",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "330.7 KUS e",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.84",
    "deskripsi": "Buku teks Ekonomi SMA/MA Kelas XII Kurikulum Merdeka Edisi Perdagangan Ekspor Impor dan Neraca Perdagangan Nasional terbitan Grafindo.",
    "cover": "/uploads/covers/cover-ekonomi-internasional-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 55,
    "id_kategori": 1,
    "isbn": "978-602-01-2958-7",
    "judul": "Kimia Terapan & Industri untuk SMA/MA Kelas XII",
    "pengarang": "Rino Margayu",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "540.7 MAR k",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.83",
    "deskripsi": "Buku teks Kimia untuk SMA/MA Kelas XII Kurikulum Merdeka Edisi Kimia Bahan Alam, Ekstraksi Kafein, dan Termokimia terbitan Grafindo.",
    "cover": "/uploads/covers/cover-kimia-terapan-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 56,
    "id_kategori": 1,
    "isbn": "978-602-01-2959-4",
    "judul": "Pendidikan Pancasila untuk SMA/MA/SMK/MAK Kelas XII",
    "pengarang": "Silvan Egistian Nugraha",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "320.507 NUG p",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.86",
    "deskripsi": "Buku teks utama Pendidikan Pancasila untuk SMA/MA/SMK/MAK Kelas XII Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-pancasila-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 57,
    "id_kategori": 1,
    "isbn": "978-602-01-2960-0",
    "judul": "PJOK (Pendidikan Jasmani, Olahraga, dan Kesehatan) untuk SMA/MA/SMK/MAK Kelas XII",
    "pengarang": "Pury Mulyani",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "613.7 MUL p",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.82",
    "deskripsi": "Buku teks utama PJOK untuk SMA/MA/SMK/MAK Kelas XII Kurikulum Merdeka terbitan Grafindo Media Pratama.",
    "cover": "/uploads/covers/cover-pjok-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 58,
    "id_kategori": 1,
    "isbn": "978-602-01-2961-7",
    "judul": "Informatika Rekayasa Perangkat Keras & IoT untuk SMA/MA Kelas XII",
    "pengarang": "Willdan Aprizal Arifin",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "004.07 ARI i",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.88",
    "deskripsi": "Buku teks Informatika untuk SMA/MA Kelas XII Kurikulum Merdeka Edisi Robotika Berbasis Mikrokontroler dan Robot Cerdas terbitan Grafindo.",
    "cover": "/uploads/covers/cover-informatika-robotika-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 59,
    "id_kategori": 1,
    "isbn": "978-602-01-2962-4",
    "judul": "Geografi Sumber Daya Alam & Perkebunan untuk SMA/MA Kelas XII",
    "pengarang": "Yuvenalis Anggi Aditya & Rizky Tifa Amalia",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "910.7 ADI g",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.81",
    "deskripsi": "Buku Geografi SMA/MA Kelas XII Kurikulum Merdeka Edisi Sumber Daya Alam Hayati dan Industri Perkebunan Karet terbitan Grafindo.",
    "cover": "/uploads/covers/cover-geografi-perkebunan-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 60,
    "id_kategori": 1,
    "isbn": "978-602-01-2281-6",
    "judul": "Buku Siswa Aktif dan Kreatif Belajar Fisika untuk SMA/MA Kelas XII Peminatan MIPA",
    "pengarang": "Ketut Kamajaya & Wawan Purnama",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "530.7 KAM a",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2018,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.79",
    "deskripsi": "Buku Siswa Aktif dan Kreatif Belajar Fisika untuk SMA/MA Kelas XII Peminatan MIPA Kurikulum 2013 Edisi Revisi terbitan Grafindo.",
    "cover": "/uploads/covers/cover-fisika-k13-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 61,
    "id_kategori": 1,
    "isbn": "978-602-01-2282-3",
    "judul": "Buku Siswa Aktif dan Kreatif Belajar Matematika untuk SMA/MA Kelas XII Peminatan MIPA",
    "pengarang": "Nanang Priatna & Tito Sukamto",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "510.7 PRI a",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2018,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.78",
    "deskripsi": "Buku Siswa Aktif dan Kreatif Belajar Matematika untuk SMA/MA Kelas XII Peminatan MIPA Kurikulum 2013 Edisi Revisi terbitan Grafindo.",
    "cover": "/uploads/covers/cover-matematika-k13-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 62,
    "id_kategori": 1,
    "isbn": "978-602-01-2283-0",
    "judul": "Buku Siswa Aktif dan Kreatif Belajar Sosiologi untuk SMA/MA Kelas XII Peminatan IPS",
    "pengarang": "Janu Murdiyatmoko, Citra Handayani, Hariyadi",
    "penerbit": "Grafindo Media Pratama",
    "nomor_panggil": "301.07 MUR a",
    "lokasi_rak": "Rak Buku Kelas XII",
    "tahun_terbit": 2018,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.76",
    "deskripsi": "Buku Siswa Aktif dan Kreatif Belajar Sosiologi untuk SMA/MA Kelas XII Peminatan IPS Kurikulum 2013 Edisi Revisi terbitan Grafindo.",
    "cover": "/uploads/covers/cover-sosiologi-k13-grafindo-xii.jpg",
    "created_at": "2026-10-23T11:40:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 63,
    "id_kategori": 2,
    "isbn": "978-623-93821-0-1",
    "judul": "Ziarah Merah Muda",
    "pengarang": "Buzairi, Eltri Susanti Djo Talo, Gabriela Juces Dasilva, Gradiana Abuk, dkk.",
    "penerbit": "Edupena",
    "nomor_panggil": "813.01 BUZ z",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2021,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Antologi karya sastra dan prosa bertema perjalanan cinta, ketabahan, dan ziarah kehidupan karya para pendidik dan pegiat literasi.",
    "cover": "/uploads/covers/cover-ziarah-merah-muda-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 64,
    "id_kategori": 2,
    "isbn": "978-602-53210-4-7",
    "judul": "Ensiklopedia Pengetahuan Umum: seri Pelestarian Lingkungan dan Tempat-tempat Bersejarah",
    "pengarang": "Pratiwi",
    "penerbit": "CV. Citralab",
    "nomor_panggil": "030.1 PRA e",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2020,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.80",
    "deskripsi": "Buku ensiklopedia bergambar memuat informasi komprehensif mengenai pelestarian lingkungan hidup dan destinasi warisan sejarah dunia.",
    "cover": "/uploads/covers/cover-ensiklopedia-pengetahuan-umum-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 65,
    "id_kategori": 2,
    "isbn": "978-623-7419-55-2",
    "judul": "Pena Pengabdian: Kumpulan Artikel Pendidik dan Tenaga Kependidikan SMA Negeri 5 Kota Kupang (Jilid 1)",
    "pengarang": "Reinhard L. Meo & Gusty Rikarno",
    "penerbit": "Komunitas Pendidik SMAN 5 Kupang",
    "nomor_panggil": "814.01 MEO p",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2022,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.95",
    "deskripsi": "Antologi artikel reflektif dan gagasan inovatif pendidik serta tenaga kependidikan SMA Negeri 5 Kota Kupang dalam dedikasi mencerdaskan generasi bangsa.",
    "cover": "/uploads/covers/cover-pena-pengabdian-jilid-1-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 66,
    "id_kategori": 2,
    "isbn": "978-623-92144-8-8",
    "judul": "Memberi Inspirasi untuk Negeri: Antologi Kisah WIT 2020 Bersama Bunda Lilis Sutikno",
    "pengarang": "Dra. Lilis Ika Herpianti Sutikno, S.H., dkk.",
    "penerbit": "Wardah Inspiring Teacher",
    "nomor_panggil": "813.02 SUT m",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2021,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.88",
    "deskripsi": "Kisah inspiratif dedikasi guru penggerak Nusantara program Wardah Inspiring Teacher 2020 dalam menyalakan api literasi di pelosok negeri.",
    "cover": "/uploads/covers/cover-memberi-inspirasi-untuk-negeri-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 67,
    "id_kategori": 2,
    "isbn": "978-623-95112-3-5",
    "judul": "Pesan Guru Lintas Abad: Antologi Cerita Tentang Guruku",
    "pengarang": "Thomas Akaraya Sogen, dkk.",
    "penerbit": "Kelas WAG MBI Publisher",
    "nomor_panggil": "813.03 SOG p",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2021,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.86",
    "deskripsi": "Kumpulan cerita reflektif dan penghormatan kepada sosok guru sepanjang zaman yang membimbing budi pekerti serta kepemimpinan masa depan.",
    "cover": "/uploads/covers/cover-pesan-guru-lintas-abad-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 68,
    "id_kategori": 2,
    "isbn": "978-623-93821-2-5",
    "judul": "Wanita Karier #Jilid 1",
    "pengarang": "Eltri Susanti Djo Talo, Yublina Fay, Janrida Nahak Muti, Muh. Natsir Ede, dkk.",
    "penerbit": "Edupena",
    "nomor_panggil": "813.04 TAL w",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2021,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.82",
    "deskripsi": "Kumpulan kisah naratif perjuangan, dinamika profesionalisme, dan emansipasi perempuan dalam menyeimbangkan karier dan keluarga.",
    "cover": "/uploads/covers/cover-wanita-karier-jilid-1-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 69,
    "id_kategori": 2,
    "isbn": "978-623-98834-1-7",
    "judul": "Menenun Masa Depan Indonesia Dari Bumi Pancasila",
    "pengarang": "Wilfrid K. Nono, dkk.",
    "penerbit": "Flobamorata Press",
    "nomor_panggil": "814.02 NON m",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2024,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.90",
    "deskripsi": "Buku narasi pembangunan dan kebudayaan Nusa Tenggara Timur bertumpu pada kearifan tenun ikat dan falsafah nilai luhur Pancasila.",
    "cover": "/uploads/covers/cover-menenun-masa-depan-indonesia-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 70,
    "id_kategori": 2,
    "isbn": "978-0-312-38308-4",
    "judul": "Tempted (Tergoda): A House of Night Novel",
    "pengarang": "P. C. Cast & Kristin Cast",
    "penerbit": "St. Martin's Griffin",
    "nomor_panggil": "813.08 CAS t",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2010,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.87",
    "deskripsi": "Novel fantasi terlaris New York Times menceritakan kelanjutan petualangan Zoey Redbird di House of Night menghadapi godaan kekuatan gelap.",
    "cover": "/uploads/covers/cover-tempted-house-of-night-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 71,
    "id_kategori": 2,
    "isbn": "978-623-98834-3-1",
    "judul": "Gerak Langkah Pemimpin di Bumi Flobamorata (100 Hari Kerja Melki-Johni)",
    "pengarang": "Wilfrid K. Nono, dkk.",
    "penerbit": "Flobamorata Press",
    "nomor_panggil": "814.03 NON g",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2025,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.85",
    "deskripsi": "Catatan narasi dan rekam jejak program kerja strategis kepemimpinan di provinsi Nusa Tenggara Timur demi kesejahteraan rakyat.",
    "cover": "/uploads/covers/cover-gerak-langkah-pemimpin-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 72,
    "id_kategori": 2,
    "isbn": "978-979-015-840-5",
    "judul": "Yang Terakhir Masuk Surga: Kisah-Kisah Hikmah Terbaik dalam Khazanah Kitab Klasik Islam",
    "pengarang": "Ismatillah Nouad",
    "penerbit": "Grasindo",
    "nomor_panggil": "297.08 NOU y",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2019,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.91",
    "deskripsi": "Kisah-kisah fabel dan hikmah spiritual penuh kebijaksanaan dari khazanah kitab klasik Islam untuk memperkaya batin dan moral pembaca.",
    "cover": "/uploads/covers/cover-yang-terakhir-masuk-surga-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 73,
    "id_kategori": 2,
    "isbn": "978-623-93821-5-6",
    "judul": "Hadiah untuk Bundaku (Jilid II)",
    "pengarang": "Carolina Jovika Sigi, Skolastika Lebo, Inocentia Imelda Doe Nuga, dkk.",
    "penerbit": "Edupena",
    "nomor_panggil": "813.05 SIG h",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2021,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.88",
    "deskripsi": "Antologi cerpen dan puisi siswa-siswi SMA se-Nusa Tenggara Timur sebagai persembahan cinta terindah untuk ibunda tercinta.",
    "cover": "/uploads/covers/cover-hadiah-untuk-bundaku-jilid-2-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 74,
    "id_kategori": 2,
    "isbn": "978-623-98834-5-5",
    "judul": "Jejak Langkah 67 Tahun NTT",
    "pengarang": "Herman Musakabe & Wilfrid K. Nono, dkk.",
    "penerbit": "Flobamorata Press",
    "nomor_panggil": "814.04 MUS j",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2025,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.89",
    "deskripsi": "Rangkaian biografi naratif, memoar para tokoh pemimpin, dan transformasi pembangunan Nusa Tenggara Timur dalam kurun waktu 67 tahun.",
    "cover": "/uploads/covers/cover-jejak-langkah-67-tahun-ntt-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  },
  {
    "id_buku": 75,
    "id_kategori": 2,
    "isbn": "978-979-3725-77-2",
    "judul": "Ruah 2020: Sabda Allah Menyegarkan Jiwa",
    "pengarang": "Karmelindo",
    "penerbit": "Penerbit Karmelindo",
    "nomor_panggil": "230.1 KAR r",
    "lokasi_rak": "Rak Fiksi",
    "tahun_terbit": 2020,
    "jumlah_buku": 4,
    "jumlah_tersedia": 4,
    "rating_rata_rata": "4.86",
    "deskripsi": "Kumpulan renungan batin harian, doa, dan refleksi rohani bertema peneguhan jiwa dalam menghadapi cobaan hidup.",
    "cover": "/uploads/covers/cover-ruah-2020-fiksi.jpg",
    "created_at": "2026-10-23T12:00:00.000Z",
    "jenis_koleksi": "Buku Cetak Fisik",
    "link_ebook": null
  }
],
  eksemplar: [
  {
    "id_eksemplar": 125,
    "id_buku": 1,
    "kode_eksemplar": "SMAN5/2024/XI/MAT/001-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 2,
    "id_buku": 1,
    "kode_eksemplar": "SMAN5/2024/XI/MAT/001-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 3,
    "id_buku": 1,
    "kode_eksemplar": "SMAN5/2024/XI/MAT/001-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 4,
    "id_buku": 1,
    "kode_eksemplar": "SMAN5/2024/XI/MAT/001-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 5,
    "id_buku": 2,
    "kode_eksemplar": "SMAN5/2021/X/INF/002-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Dipinjam"
  },
  {
    "id_eksemplar": 6,
    "id_buku": 2,
    "kode_eksemplar": "SMAN5/2021/X/INF/002-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 7,
    "id_buku": 2,
    "kode_eksemplar": "SMAN5/2021/X/INF/002-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 8,
    "id_buku": 2,
    "kode_eksemplar": "SMAN5/2021/X/INF/002-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 9,
    "id_buku": 3,
    "kode_eksemplar": "SMAN5/2024/XI/FIS/003-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 10,
    "id_buku": 3,
    "kode_eksemplar": "SMAN5/2024/XI/FIS/003-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 11,
    "id_buku": 3,
    "kode_eksemplar": "SMAN5/2024/XI/FIS/003-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 12,
    "id_buku": 3,
    "kode_eksemplar": "SMAN5/2024/XI/FIS/003-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 21,
    "id_buku": 6,
    "kode_eksemplar": "SMAN5/2023/X/KIM/006-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 22,
    "id_buku": 6,
    "kode_eksemplar": "SMAN5/2023/X/KIM/006-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 23,
    "id_buku": 6,
    "kode_eksemplar": "SMAN5/2023/X/KIM/006-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 24,
    "id_buku": 6,
    "kode_eksemplar": "SMAN5/2023/X/KIM/006-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 25,
    "id_buku": 7,
    "kode_eksemplar": "SMAN5/2023/X/EKO/007-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 26,
    "id_buku": 7,
    "kode_eksemplar": "SMAN5/2023/X/EKO/007-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 27,
    "id_buku": 7,
    "kode_eksemplar": "SMAN5/2023/X/EKO/007-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 28,
    "id_buku": 7,
    "kode_eksemplar": "SMAN5/2023/X/EKO/007-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 29,
    "id_buku": 8,
    "kode_eksemplar": "SMAN5/2022/X/GEN/008-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 30,
    "id_buku": 8,
    "kode_eksemplar": "SMAN5/2022/X/GEN/008-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 31,
    "id_buku": 8,
    "kode_eksemplar": "SMAN5/2022/X/GEN/008-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 32,
    "id_buku": 8,
    "kode_eksemplar": "SMAN5/2022/X/GEN/008-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 33,
    "id_buku": 9,
    "kode_eksemplar": "SMAN5/2023/X/PKN/009-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 34,
    "id_buku": 9,
    "kode_eksemplar": "SMAN5/2023/X/PKN/009-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 35,
    "id_buku": 9,
    "kode_eksemplar": "SMAN5/2023/X/PKN/009-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 36,
    "id_buku": 9,
    "kode_eksemplar": "SMAN5/2023/X/PKN/009-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 37,
    "id_buku": 10,
    "kode_eksemplar": "SMAN5/2024/X/INF/010-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 38,
    "id_buku": 10,
    "kode_eksemplar": "SMAN5/2024/X/INF/010-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 39,
    "id_buku": 10,
    "kode_eksemplar": "SMAN5/2024/X/INF/010-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 40,
    "id_buku": 10,
    "kode_eksemplar": "SMAN5/2024/X/INF/010-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 41,
    "id_buku": 11,
    "kode_eksemplar": "SMAN5/2023/X/SOS/011-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 42,
    "id_buku": 11,
    "kode_eksemplar": "SMAN5/2023/X/SOS/011-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 43,
    "id_buku": 11,
    "kode_eksemplar": "SMAN5/2023/X/SOS/011-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 44,
    "id_buku": 11,
    "kode_eksemplar": "SMAN5/2023/X/SOS/011-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 45,
    "id_buku": 12,
    "kode_eksemplar": "SMAN5/2023/X/GEO/012-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 46,
    "id_buku": 12,
    "kode_eksemplar": "SMAN5/2023/X/GEO/012-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 47,
    "id_buku": 12,
    "kode_eksemplar": "SMAN5/2023/X/GEO/012-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 48,
    "id_buku": 12,
    "kode_eksemplar": "SMAN5/2023/X/GEO/012-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 49,
    "id_buku": 13,
    "kode_eksemplar": "SMAN5/2022/X/SBD/013-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 50,
    "id_buku": 13,
    "kode_eksemplar": "SMAN5/2022/X/SBD/013-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 51,
    "id_buku": 13,
    "kode_eksemplar": "SMAN5/2022/X/SBD/013-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 52,
    "id_buku": 13,
    "kode_eksemplar": "SMAN5/2022/X/SBD/013-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 53,
    "id_buku": 14,
    "kode_eksemplar": "SMAN5/2021/X/GEN/014-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 54,
    "id_buku": 14,
    "kode_eksemplar": "SMAN5/2021/X/GEN/014-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 55,
    "id_buku": 14,
    "kode_eksemplar": "SMAN5/2021/X/GEN/014-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 56,
    "id_buku": 14,
    "kode_eksemplar": "SMAN5/2021/X/GEN/014-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 57,
    "id_buku": 15,
    "kode_eksemplar": "SMAN5/2021/X/GEN/015-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 58,
    "id_buku": 15,
    "kode_eksemplar": "SMAN5/2021/X/GEN/015-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 59,
    "id_buku": 15,
    "kode_eksemplar": "SMAN5/2021/X/GEN/015-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 60,
    "id_buku": 15,
    "kode_eksemplar": "SMAN5/2021/X/GEN/015-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 61,
    "id_buku": 16,
    "kode_eksemplar": "SMAN5/2023/X/INF/016-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 62,
    "id_buku": 16,
    "kode_eksemplar": "SMAN5/2023/X/INF/016-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 63,
    "id_buku": 16,
    "kode_eksemplar": "SMAN5/2023/X/INF/016-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 64,
    "id_buku": 16,
    "kode_eksemplar": "SMAN5/2023/X/INF/016-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 65,
    "id_buku": 17,
    "kode_eksemplar": "SMAN5/2022/XII/INF/017-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 66,
    "id_buku": 17,
    "kode_eksemplar": "SMAN5/2022/XII/INF/017-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 67,
    "id_buku": 17,
    "kode_eksemplar": "SMAN5/2022/XII/INF/017-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 68,
    "id_buku": 17,
    "kode_eksemplar": "SMAN5/2022/XII/INF/017-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 69,
    "id_buku": 18,
    "kode_eksemplar": "SMAN5/2023/XI/SEJ/018-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 70,
    "id_buku": 18,
    "kode_eksemplar": "SMAN5/2023/XI/SEJ/018-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 71,
    "id_buku": 18,
    "kode_eksemplar": "SMAN5/2023/XI/SEJ/018-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 72,
    "id_buku": 18,
    "kode_eksemplar": "SMAN5/2023/XI/SEJ/018-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 73,
    "id_buku": 19,
    "kode_eksemplar": "SMAN5/2024/XI/KIM/019-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 74,
    "id_buku": 19,
    "kode_eksemplar": "SMAN5/2024/XI/KIM/019-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 75,
    "id_buku": 19,
    "kode_eksemplar": "SMAN5/2024/XI/KIM/019-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 76,
    "id_buku": 19,
    "kode_eksemplar": "SMAN5/2024/XI/KIM/019-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 77,
    "id_buku": 20,
    "kode_eksemplar": "SMAN5/2024/XI/SEJ/020-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 78,
    "id_buku": 20,
    "kode_eksemplar": "SMAN5/2024/XI/SEJ/020-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 79,
    "id_buku": 20,
    "kode_eksemplar": "SMAN5/2024/XI/SEJ/020-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 80,
    "id_buku": 20,
    "kode_eksemplar": "SMAN5/2024/XI/SEJ/020-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 81,
    "id_buku": 21,
    "kode_eksemplar": "SMAN5/2023/XI/SOS/021-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 82,
    "id_buku": 21,
    "kode_eksemplar": "SMAN5/2023/XI/SOS/021-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 83,
    "id_buku": 21,
    "kode_eksemplar": "SMAN5/2023/XI/SOS/021-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 84,
    "id_buku": 21,
    "kode_eksemplar": "SMAN5/2023/XI/SOS/021-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 85,
    "id_buku": 22,
    "kode_eksemplar": "SMAN5/2023/XI/SBD/022-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 86,
    "id_buku": 22,
    "kode_eksemplar": "SMAN5/2023/XI/SBD/022-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 87,
    "id_buku": 22,
    "kode_eksemplar": "SMAN5/2023/XI/SBD/022-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 88,
    "id_buku": 22,
    "kode_eksemplar": "SMAN5/2023/XI/SBD/022-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 89,
    "id_buku": 23,
    "kode_eksemplar": "SMAN5/2024/XI/MAT/023-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 90,
    "id_buku": 23,
    "kode_eksemplar": "SMAN5/2024/XI/MAT/023-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 91,
    "id_buku": 23,
    "kode_eksemplar": "SMAN5/2024/XI/MAT/023-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 92,
    "id_buku": 23,
    "kode_eksemplar": "SMAN5/2024/XI/MAT/023-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 93,
    "id_buku": 24,
    "kode_eksemplar": "SMAN5/2024/XI/ING/024-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 94,
    "id_buku": 24,
    "kode_eksemplar": "SMAN5/2024/XI/ING/024-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 95,
    "id_buku": 24,
    "kode_eksemplar": "SMAN5/2024/XI/ING/024-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 96,
    "id_buku": 24,
    "kode_eksemplar": "SMAN5/2024/XI/ING/024-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 97,
    "id_buku": 25,
    "kode_eksemplar": "SMAN5/2024/XI/GEO/025-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 98,
    "id_buku": 25,
    "kode_eksemplar": "SMAN5/2024/XI/GEO/025-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 99,
    "id_buku": 25,
    "kode_eksemplar": "SMAN5/2024/XI/GEO/025-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 100,
    "id_buku": 25,
    "kode_eksemplar": "SMAN5/2024/XI/GEO/025-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 101,
    "id_buku": 26,
    "kode_eksemplar": "SMAN5/2021/XI/PAK/026-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 102,
    "id_buku": 26,
    "kode_eksemplar": "SMAN5/2021/XI/PAK/026-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 103,
    "id_buku": 26,
    "kode_eksemplar": "SMAN5/2021/XI/PAK/026-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 104,
    "id_buku": 26,
    "kode_eksemplar": "SMAN5/2021/XI/PAK/026-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 105,
    "id_buku": 27,
    "kode_eksemplar": "SMAN5/2023/XI/EKO/027-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 106,
    "id_buku": 27,
    "kode_eksemplar": "SMAN5/2023/XI/EKO/027-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 107,
    "id_buku": 27,
    "kode_eksemplar": "SMAN5/2023/XI/EKO/027-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 108,
    "id_buku": 27,
    "kode_eksemplar": "SMAN5/2023/XI/EKO/027-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 109,
    "id_buku": 28,
    "kode_eksemplar": "SMAN5/2021/XI/SEJ/028-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 110,
    "id_buku": 28,
    "kode_eksemplar": "SMAN5/2021/XI/SEJ/028-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 111,
    "id_buku": 28,
    "kode_eksemplar": "SMAN5/2021/XI/SEJ/028-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 112,
    "id_buku": 28,
    "kode_eksemplar": "SMAN5/2021/XI/SEJ/028-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 113,
    "id_buku": 29,
    "kode_eksemplar": "SMAN5/2021/XI/IND/029-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 114,
    "id_buku": 29,
    "kode_eksemplar": "SMAN5/2021/XI/IND/029-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 115,
    "id_buku": 29,
    "kode_eksemplar": "SMAN5/2021/XI/IND/029-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 116,
    "id_buku": 29,
    "kode_eksemplar": "SMAN5/2021/XI/IND/029-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 117,
    "id_buku": 30,
    "kode_eksemplar": "SMAN5/2017/XI/ING/030-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 118,
    "id_buku": 30,
    "kode_eksemplar": "SMAN5/2017/XI/ING/030-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 119,
    "id_buku": 30,
    "kode_eksemplar": "SMAN5/2017/XI/ING/030-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 120,
    "id_buku": 30,
    "kode_eksemplar": "SMAN5/2017/XI/ING/030-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 121,
    "id_buku": 31,
    "kode_eksemplar": "SMAN5/2021/XI/ING/031-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 122,
    "id_buku": 31,
    "kode_eksemplar": "SMAN5/2021/XI/ING/031-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 123,
    "id_buku": 31,
    "kode_eksemplar": "SMAN5/2021/XI/ING/031-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 124,
    "id_buku": 31,
    "kode_eksemplar": "SMAN5/2021/XI/ING/031-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 126,
    "id_buku": 32,
    "kode_eksemplar": "SMAN5/2024/XII/SBD/032-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 127,
    "id_buku": 32,
    "kode_eksemplar": "SMAN5/2024/XII/SBD/032-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 128,
    "id_buku": 32,
    "kode_eksemplar": "SMAN5/2024/XII/SBD/032-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 129,
    "id_buku": 32,
    "kode_eksemplar": "SMAN5/2024/XII/SBD/032-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 130,
    "id_buku": 33,
    "kode_eksemplar": "SMAN5/2024/XII/GEO/033-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 131,
    "id_buku": 33,
    "kode_eksemplar": "SMAN5/2024/XII/GEO/033-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 132,
    "id_buku": 33,
    "kode_eksemplar": "SMAN5/2024/XII/GEO/033-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 133,
    "id_buku": 33,
    "kode_eksemplar": "SMAN5/2024/XII/GEO/033-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 134,
    "id_buku": 34,
    "kode_eksemplar": "SMAN5/2024/XII/SBD/034-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 135,
    "id_buku": 34,
    "kode_eksemplar": "SMAN5/2024/XII/SBD/034-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 136,
    "id_buku": 34,
    "kode_eksemplar": "SMAN5/2024/XII/SBD/034-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 137,
    "id_buku": 34,
    "kode_eksemplar": "SMAN5/2024/XII/SBD/034-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 138,
    "id_buku": 35,
    "kode_eksemplar": "SMAN5/2024/XII/IND/035-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 139,
    "id_buku": 35,
    "kode_eksemplar": "SMAN5/2024/XII/IND/035-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 140,
    "id_buku": 35,
    "kode_eksemplar": "SMAN5/2024/XII/IND/035-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 141,
    "id_buku": 35,
    "kode_eksemplar": "SMAN5/2024/XII/IND/035-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 142,
    "id_buku": 36,
    "kode_eksemplar": "SMAN5/2024/XII/PAI/036-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 143,
    "id_buku": 36,
    "kode_eksemplar": "SMAN5/2024/XII/PAI/036-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 144,
    "id_buku": 36,
    "kode_eksemplar": "SMAN5/2024/XII/PAI/036-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 145,
    "id_buku": 36,
    "kode_eksemplar": "SMAN5/2024/XII/PAI/036-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 146,
    "id_buku": 37,
    "kode_eksemplar": "SMAN5/2024/XII/MAT/037-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 147,
    "id_buku": 37,
    "kode_eksemplar": "SMAN5/2024/XII/MAT/037-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 148,
    "id_buku": 37,
    "kode_eksemplar": "SMAN5/2024/XII/MAT/037-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 149,
    "id_buku": 37,
    "kode_eksemplar": "SMAN5/2024/XII/MAT/037-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 150,
    "id_buku": 38,
    "kode_eksemplar": "SMAN5/2024/XII/FIS/038-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 151,
    "id_buku": 38,
    "kode_eksemplar": "SMAN5/2024/XII/FIS/038-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 152,
    "id_buku": 38,
    "kode_eksemplar": "SMAN5/2024/XII/FIS/038-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 153,
    "id_buku": 38,
    "kode_eksemplar": "SMAN5/2024/XII/FIS/038-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 154,
    "id_buku": 39,
    "kode_eksemplar": "SMAN5/2022/XII/GEO/039-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 155,
    "id_buku": 39,
    "kode_eksemplar": "SMAN5/2022/XII/GEO/039-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 156,
    "id_buku": 39,
    "kode_eksemplar": "SMAN5/2022/XII/GEO/039-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 157,
    "id_buku": 39,
    "kode_eksemplar": "SMAN5/2022/XII/GEO/039-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 158,
    "id_buku": 40,
    "kode_eksemplar": "SMAN5/2018/XII/SBD/040-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 159,
    "id_buku": 40,
    "kode_eksemplar": "SMAN5/2018/XII/SBD/040-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 160,
    "id_buku": 40,
    "kode_eksemplar": "SMAN5/2018/XII/SBD/040-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 161,
    "id_buku": 40,
    "kode_eksemplar": "SMAN5/2018/XII/SBD/040-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 162,
    "id_buku": 41,
    "kode_eksemplar": "SMAN5/2024/XII/KIM/041-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 163,
    "id_buku": 41,
    "kode_eksemplar": "SMAN5/2024/XII/KIM/041-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 164,
    "id_buku": 41,
    "kode_eksemplar": "SMAN5/2024/XII/KIM/041-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 165,
    "id_buku": 41,
    "kode_eksemplar": "SMAN5/2024/XII/KIM/041-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 166,
    "id_buku": 42,
    "kode_eksemplar": "SMAN5/2024/XII/EKO/042-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 167,
    "id_buku": 42,
    "kode_eksemplar": "SMAN5/2024/XII/EKO/042-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 168,
    "id_buku": 42,
    "kode_eksemplar": "SMAN5/2024/XII/EKO/042-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 169,
    "id_buku": 42,
    "kode_eksemplar": "SMAN5/2024/XII/EKO/042-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 170,
    "id_buku": 43,
    "kode_eksemplar": "SMAN5/2024/XII/SEJ/043-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 171,
    "id_buku": 43,
    "kode_eksemplar": "SMAN5/2024/XII/SEJ/043-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 172,
    "id_buku": 43,
    "kode_eksemplar": "SMAN5/2024/XII/SEJ/043-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 173,
    "id_buku": 43,
    "kode_eksemplar": "SMAN5/2024/XII/SEJ/043-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 174,
    "id_buku": 44,
    "kode_eksemplar": "SMAN5/2022/XII/IND/044-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 175,
    "id_buku": 44,
    "kode_eksemplar": "SMAN5/2022/XII/IND/044-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 176,
    "id_buku": 44,
    "kode_eksemplar": "SMAN5/2022/XII/IND/044-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 177,
    "id_buku": 44,
    "kode_eksemplar": "SMAN5/2022/XII/IND/044-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 178,
    "id_buku": 45,
    "kode_eksemplar": "SMAN5/2024/XII/PJK/045-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 179,
    "id_buku": 45,
    "kode_eksemplar": "SMAN5/2024/XII/PJK/045-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 180,
    "id_buku": 45,
    "kode_eksemplar": "SMAN5/2024/XII/PJK/045-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 181,
    "id_buku": 45,
    "kode_eksemplar": "SMAN5/2024/XII/PJK/045-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 182,
    "id_buku": 46,
    "kode_eksemplar": "SMAN5/2024/XII/BIO/046-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 183,
    "id_buku": 46,
    "kode_eksemplar": "SMAN5/2024/XII/BIO/046-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 184,
    "id_buku": 46,
    "kode_eksemplar": "SMAN5/2024/XII/BIO/046-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 185,
    "id_buku": 46,
    "kode_eksemplar": "SMAN5/2024/XII/BIO/046-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 186,
    "id_buku": 47,
    "kode_eksemplar": "SMAN5/2024/XII/SOS/047-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 187,
    "id_buku": 47,
    "kode_eksemplar": "SMAN5/2024/XII/SOS/047-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 188,
    "id_buku": 47,
    "kode_eksemplar": "SMAN5/2024/XII/SOS/047-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 189,
    "id_buku": 47,
    "kode_eksemplar": "SMAN5/2024/XII/SOS/047-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 190,
    "id_buku": 48,
    "kode_eksemplar": "SMAN5/2022/XII/PKN/048-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 191,
    "id_buku": 48,
    "kode_eksemplar": "SMAN5/2022/XII/PKN/048-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 192,
    "id_buku": 48,
    "kode_eksemplar": "SMAN5/2022/XII/PKN/048-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 193,
    "id_buku": 48,
    "kode_eksemplar": "SMAN5/2022/XII/PKN/048-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 194,
    "id_buku": 49,
    "kode_eksemplar": "SMAN5/2024/XII/SBD/049-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 195,
    "id_buku": 49,
    "kode_eksemplar": "SMAN5/2024/XII/SBD/049-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 196,
    "id_buku": 49,
    "kode_eksemplar": "SMAN5/2024/XII/SBD/049-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 197,
    "id_buku": 49,
    "kode_eksemplar": "SMAN5/2024/XII/SBD/049-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 198,
    "id_buku": 50,
    "kode_eksemplar": "SMAN5/2024/XII/PAI/050-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 199,
    "id_buku": 50,
    "kode_eksemplar": "SMAN5/2024/XII/PAI/050-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 200,
    "id_buku": 50,
    "kode_eksemplar": "SMAN5/2024/XII/PAI/050-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 201,
    "id_buku": 50,
    "kode_eksemplar": "SMAN5/2024/XII/PAI/050-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 202,
    "id_buku": 51,
    "kode_eksemplar": "SMAN5/2024/XII/FIS/051-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 203,
    "id_buku": 51,
    "kode_eksemplar": "SMAN5/2024/XII/FIS/051-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 204,
    "id_buku": 51,
    "kode_eksemplar": "SMAN5/2024/XII/FIS/051-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 205,
    "id_buku": 51,
    "kode_eksemplar": "SMAN5/2024/XII/FIS/051-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 206,
    "id_buku": 52,
    "kode_eksemplar": "SMAN5/2024/XII/BIO/052-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 207,
    "id_buku": 52,
    "kode_eksemplar": "SMAN5/2024/XII/BIO/052-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 208,
    "id_buku": 52,
    "kode_eksemplar": "SMAN5/2024/XII/BIO/052-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 209,
    "id_buku": 52,
    "kode_eksemplar": "SMAN5/2024/XII/BIO/052-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 210,
    "id_buku": 53,
    "kode_eksemplar": "SMAN5/2024/XII/ING/053-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 211,
    "id_buku": 53,
    "kode_eksemplar": "SMAN5/2024/XII/ING/053-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 212,
    "id_buku": 53,
    "kode_eksemplar": "SMAN5/2024/XII/ING/053-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 213,
    "id_buku": 53,
    "kode_eksemplar": "SMAN5/2024/XII/ING/053-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 214,
    "id_buku": 54,
    "kode_eksemplar": "SMAN5/2024/XII/EKO/054-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 215,
    "id_buku": 54,
    "kode_eksemplar": "SMAN5/2024/XII/EKO/054-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 216,
    "id_buku": 54,
    "kode_eksemplar": "SMAN5/2024/XII/EKO/054-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 217,
    "id_buku": 54,
    "kode_eksemplar": "SMAN5/2024/XII/EKO/054-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 218,
    "id_buku": 55,
    "kode_eksemplar": "SMAN5/2024/XII/KIM/055-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 219,
    "id_buku": 55,
    "kode_eksemplar": "SMAN5/2024/XII/KIM/055-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 220,
    "id_buku": 55,
    "kode_eksemplar": "SMAN5/2024/XII/KIM/055-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 221,
    "id_buku": 55,
    "kode_eksemplar": "SMAN5/2024/XII/KIM/055-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 222,
    "id_buku": 56,
    "kode_eksemplar": "SMAN5/2024/XII/PKN/056-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 223,
    "id_buku": 56,
    "kode_eksemplar": "SMAN5/2024/XII/PKN/056-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 224,
    "id_buku": 56,
    "kode_eksemplar": "SMAN5/2024/XII/PKN/056-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 225,
    "id_buku": 56,
    "kode_eksemplar": "SMAN5/2024/XII/PKN/056-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 226,
    "id_buku": 57,
    "kode_eksemplar": "SMAN5/2024/XII/PJK/057-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 227,
    "id_buku": 57,
    "kode_eksemplar": "SMAN5/2024/XII/PJK/057-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 228,
    "id_buku": 57,
    "kode_eksemplar": "SMAN5/2024/XII/PJK/057-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 229,
    "id_buku": 57,
    "kode_eksemplar": "SMAN5/2024/XII/PJK/057-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 230,
    "id_buku": 58,
    "kode_eksemplar": "SMAN5/2024/XII/INF/058-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 231,
    "id_buku": 58,
    "kode_eksemplar": "SMAN5/2024/XII/INF/058-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 232,
    "id_buku": 58,
    "kode_eksemplar": "SMAN5/2024/XII/INF/058-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 233,
    "id_buku": 58,
    "kode_eksemplar": "SMAN5/2024/XII/INF/058-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 234,
    "id_buku": 59,
    "kode_eksemplar": "SMAN5/2024/XII/GEO/059-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 235,
    "id_buku": 59,
    "kode_eksemplar": "SMAN5/2024/XII/GEO/059-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 236,
    "id_buku": 59,
    "kode_eksemplar": "SMAN5/2024/XII/GEO/059-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 237,
    "id_buku": 59,
    "kode_eksemplar": "SMAN5/2024/XII/GEO/059-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 238,
    "id_buku": 60,
    "kode_eksemplar": "SMAN5/2018/XII/FIS/060-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 239,
    "id_buku": 60,
    "kode_eksemplar": "SMAN5/2018/XII/FIS/060-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 240,
    "id_buku": 60,
    "kode_eksemplar": "SMAN5/2018/XII/FIS/060-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 241,
    "id_buku": 60,
    "kode_eksemplar": "SMAN5/2018/XII/FIS/060-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 242,
    "id_buku": 61,
    "kode_eksemplar": "SMAN5/2018/XII/MAT/061-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 243,
    "id_buku": 61,
    "kode_eksemplar": "SMAN5/2018/XII/MAT/061-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 244,
    "id_buku": 61,
    "kode_eksemplar": "SMAN5/2018/XII/MAT/061-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 245,
    "id_buku": 61,
    "kode_eksemplar": "SMAN5/2018/XII/MAT/061-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 246,
    "id_buku": 62,
    "kode_eksemplar": "SMAN5/2018/XII/SOS/062-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 247,
    "id_buku": 62,
    "kode_eksemplar": "SMAN5/2018/XII/SOS/062-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 248,
    "id_buku": 62,
    "kode_eksemplar": "SMAN5/2018/XII/SOS/062-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 249,
    "id_buku": 62,
    "kode_eksemplar": "SMAN5/2018/XII/SOS/062-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 250,
    "id_buku": 63,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/063-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 251,
    "id_buku": 63,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/063-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 252,
    "id_buku": 63,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/063-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 253,
    "id_buku": 63,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/063-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 254,
    "id_buku": 64,
    "kode_eksemplar": "SMAN5/2020/FK/NVL/064-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 255,
    "id_buku": 64,
    "kode_eksemplar": "SMAN5/2020/FK/NVL/064-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 256,
    "id_buku": 64,
    "kode_eksemplar": "SMAN5/2020/FK/NVL/064-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 257,
    "id_buku": 64,
    "kode_eksemplar": "SMAN5/2020/FK/NVL/064-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 258,
    "id_buku": 65,
    "kode_eksemplar": "SMAN5/2022/FK/NVL/065-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 259,
    "id_buku": 65,
    "kode_eksemplar": "SMAN5/2022/FK/NVL/065-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 260,
    "id_buku": 65,
    "kode_eksemplar": "SMAN5/2022/FK/NVL/065-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 261,
    "id_buku": 65,
    "kode_eksemplar": "SMAN5/2022/FK/NVL/065-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 262,
    "id_buku": 66,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/066-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 263,
    "id_buku": 66,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/066-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 264,
    "id_buku": 66,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/066-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 265,
    "id_buku": 66,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/066-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 266,
    "id_buku": 67,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/067-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 267,
    "id_buku": 67,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/067-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 268,
    "id_buku": 67,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/067-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 269,
    "id_buku": 67,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/067-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 270,
    "id_buku": 68,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/068-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 271,
    "id_buku": 68,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/068-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 272,
    "id_buku": 68,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/068-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 273,
    "id_buku": 68,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/068-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 274,
    "id_buku": 69,
    "kode_eksemplar": "SMAN5/2024/FK/NVL/069-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 275,
    "id_buku": 69,
    "kode_eksemplar": "SMAN5/2024/FK/NVL/069-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 276,
    "id_buku": 69,
    "kode_eksemplar": "SMAN5/2024/FK/NVL/069-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 277,
    "id_buku": 69,
    "kode_eksemplar": "SMAN5/2024/FK/NVL/069-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 278,
    "id_buku": 70,
    "kode_eksemplar": "SMAN5/2010/FK/NVL/070-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 279,
    "id_buku": 70,
    "kode_eksemplar": "SMAN5/2010/FK/NVL/070-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 280,
    "id_buku": 70,
    "kode_eksemplar": "SMAN5/2010/FK/NVL/070-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 281,
    "id_buku": 70,
    "kode_eksemplar": "SMAN5/2010/FK/NVL/070-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 282,
    "id_buku": 71,
    "kode_eksemplar": "SMAN5/2025/FK/NVL/071-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 283,
    "id_buku": 71,
    "kode_eksemplar": "SMAN5/2025/FK/NVL/071-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 284,
    "id_buku": 71,
    "kode_eksemplar": "SMAN5/2025/FK/NVL/071-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 285,
    "id_buku": 71,
    "kode_eksemplar": "SMAN5/2025/FK/NVL/071-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 286,
    "id_buku": 72,
    "kode_eksemplar": "SMAN5/2019/FK/NVL/072-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 287,
    "id_buku": 72,
    "kode_eksemplar": "SMAN5/2019/FK/NVL/072-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 288,
    "id_buku": 72,
    "kode_eksemplar": "SMAN5/2019/FK/NVL/072-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 289,
    "id_buku": 72,
    "kode_eksemplar": "SMAN5/2019/FK/NVL/072-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 290,
    "id_buku": 73,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/073-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 291,
    "id_buku": 73,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/073-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 292,
    "id_buku": 73,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/073-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 293,
    "id_buku": 73,
    "kode_eksemplar": "SMAN5/2021/FK/NVL/073-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 294,
    "id_buku": 74,
    "kode_eksemplar": "SMAN5/2025/FK/NVL/074-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 295,
    "id_buku": 74,
    "kode_eksemplar": "SMAN5/2025/FK/NVL/074-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 296,
    "id_buku": 74,
    "kode_eksemplar": "SMAN5/2025/FK/NVL/074-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 297,
    "id_buku": 74,
    "kode_eksemplar": "SMAN5/2025/FK/NVL/074-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 298,
    "id_buku": 75,
    "kode_eksemplar": "SMAN5/2020/FK/NVL/075-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 299,
    "id_buku": 75,
    "kode_eksemplar": "SMAN5/2020/FK/NVL/075-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 300,
    "id_buku": 75,
    "kode_eksemplar": "SMAN5/2020/FK/NVL/075-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 301,
    "id_buku": 75,
    "kode_eksemplar": "SMAN5/2020/FK/NVL/075-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  }
],
  kunjungan: [],
  peminjaman: [
    { id_peminjaman: 1, id_anggota: 496, tanggal_pinjam: '2026-10-30', tanggal_jatuh_tempo: '2026-11-02', tanggal_kembali: null, status_peminjaman: 'Dipinjam', id_petugas: 2 }
  ],
  detail_peminjaman: [
    { id_detail: 1, id_peminjaman: 1, id_eksemplar: 5, kondisi_saat_pinjam: 'Baik' }
  ],
  pengembalian: [],
  reservasi: [],
  ulasan: [],
  notifikasi: [],
    kerusakan: [],
    audit_log: [
    {
      id_log: 1,
      waktu: new Date('2026-10-26T07:15:00'),
      ip_address: '127.0.0.1',
      username: 'admin',
      peran: 'Admin',
      aksi: 'LOGIN_SUKSES',
      status: 'BERHASIL',
      keterangan: 'Petugas Administrator berhasil login ke portal manajemen.'
    },
    {
      id_log: 2,
      waktu: new Date('2026-10-26T08:30:12'),
      ip_address: '192.168.1.45',
      username: '0106149627',
      peran: 'Siswa',
      aksi: 'AKSES_ADMIN_DITOLAK',
      status: 'DITOLAK_403',
      keterangan: 'Upaya akses terlarang ke rute /petugas oleh akun siswa.'
    },
    {
      id_log: 3,
      waktu: new Date('2026-10-26T09:12:44'),
      ip_address: '127.0.0.1',
      username: 'kepala',
      peran: 'Kepala Perpustakaan',
      aksi: 'LOGIN_SUKSES',
      status: 'BERHASIL',
      keterangan: 'Kepala Perpustakaan (Laurensius H. Huler) login ke dashboard.'
    }
  ],
  pinjam_kelas: [
    {
      id_pinjam_kelas: 3,
      tanggal: '2026-11-07',
      jam_pinjam: '19:51',
      nama_murid: 'femilia',
      kelas: 'XI-A',
      judul_buku: 'matematika',
      nama_guru: 'ibu maria',
      jumlah: 18,
      status: 'Sedang Dipinjam di Kelas',
      waktu_kembali: null,
      catatan: 'Buku Paket Pelajaran SMAN 5'
    },
    {
      id_pinjam_kelas: 2,
      tanggal: '2026-11-06',
      jam_pinjam: '08:30',
      nama_murid: 'Alexander',
      kelas: 'X-B',
      judul_buku: 'Fisika SMA Kelas X (Fase E)',
      nama_guru: 'Agustinus Higa Huki (Fisika)',
      jumlah: 32,
      status: 'Sudah Dikembalikan',
      waktu_kembali: new Date('2026-11-06T10:15:00'),
      catatan: 'Kembali lengkap setelah jam pelajaran ke-3'
    }
  ]
};

let autoIds = {
  petugas: 7,
  kategori: 8,
  anggota: 1405,
  buku: 76,
  eksemplar: 302,
  kunjungan: 1,
  peminjaman: 2,
  detail_peminjaman: 2,
  pengembalian: 1,
  reservasi: 1,
  ulasan: 1,
  notifikasi: 1,
  kerusakan: 1,
  pinjam_kelas: 1
};

async function executeMockQuery(sql, params = []) {
  const cleanSql = sql.trim().replace(/\s+/g, ' ');
  const lower = cleanSql.toLowerCase();


  // UPDATE anggota (skor perilaku, sentimen, status, tanggungan)
  if (lower.startsWith('update anggota set')) {
    const targetId = params.length > 0 ? params[params.length - 1] : 1;
    
    const member = data.anggota.find(a => a.id_anggota === parseInt(targetId, 10));
    if (member) {
      if (lower.includes('nama =') && lower.includes('no_telepon =')) {
        if (params[0] !== undefined) member.nama = params[0];
        if (params[1] !== undefined) member.email = params[1];
        if (params[2] !== undefined) member.no_telepon = params[2];
        if (params[3] !== undefined) member.alamat = params[3];
        if (params[4] !== undefined) member.status_keanggotaan = params[4];
      }
      if (lower.includes('skor_perilaku')) {
        // params: [skor_perilaku, sentimen, targetId] or similar
        params.forEach(p => {
          if (typeof p === 'number' && p <= 100) member.skor_perilaku = p;
          if (typeof p === 'string' && (p.includes('Positif') || p.includes('Pembinaan') || p.includes('Netral'))) member.sentimen = p;
          if (p === 'Aktif' || p === 'Ditangguhkan' || p === 'Non-Aktif') member.status_keanggotaan = p;
        });
      }
      if (lower.includes('flag_kerusakan')) {
        member.flag_kerusakan = 1;
      }
    }
    return { affectedRows: 1 };
  }
  

  // Query Audit Log
  if (lower.includes('from audit_log')) {
    return [...data.audit_log].reverse();
  }
  if (lower.startsWith('insert into audit_log')) {
    const newLog = {
      id_log: data.audit_log.length + 1,
      waktu: new Date(),
      ip_address: params[0] || '127.0.0.1',
      username: params[1] || 'Anonim',
      peran: params[2] || 'Tamu',
      aksi: params[3] || 'AKSES',
      status: params[4] || 'BERHASIL',
      keterangan: params[5] || ''
    };
    data.audit_log.push(newLog);
    return { insertId: newLog.id_log };
  }
  
  
  

  // 1. SELECT MAX(id_anggota)
  if (lower.includes('select max(id_anggota)')) {
    const maxId = data.anggota.reduce((max, a) => Math.max(max, a.id_anggota), 0);
    return [{ lastId: maxId }];
  }

  // 2. SHOW TABLES
  if (lower.startsWith('show tables')) {
    return [Object.keys(data).map(t => ({ [`Tables_in_perpustakaan_sma5`]: t }))];
  }

  // 3. KPI Counts for Dashboard
  if (lower.includes('select count(*) as totalbuku from buku')) {
    return [{ totalBuku: data.buku.length }];
  }
  if (lower.includes('select count(*) as totaleksemplar from eksemplar')) {
    return [{ totalEksemplar: data.eksemplar.length }];
  }
  if (lower.includes('select count(*) as totalanggota from anggota')) {
    return [{ totalAnggota: data.anggota.filter(a => a.status_keanggotaan === 'Aktif').length }];
  }
  if (lower.includes('select count(*) as pinjamaktif from peminjaman')) {
    return [{ pinjamAktif: data.peminjaman.filter(p => p.status_peminjaman === 'Dipinjam').length }];
  }
  if (lower.includes('select count(*) as pinjamterlambat from peminjaman')) {
    return [{ pinjamTerlambat: 0 }];
  }
  if (lower.includes('select count(*) as kunjunganhariini from kunjungan')) {
    return [{ kunjunganHariIni: data.kunjungan.length }];
  }
  if (lower.includes('count(*) as totalreservasi from reservasi') || lower.includes('as totalreservasi')) {
    return [{ totalReservasi: data.reservasi.filter(r => r.status_reservasi === 'Menunggu' || r.status_reservasi === 'Siap Diambil').length }];
  }
  if (lower.includes('select count(*) as totalkerusakan from kerusakan')) {
    return [{ totalKerusakan: data.kerusakan.length }];
  }
  if (lower.includes('count(*) as hariini from kunjungan') || lower.includes('as hariini')) {
    return [{ hariIni: data.kunjungan.length }];
  }
  if (lower.includes('count(*) as bulanini from kunjungan') || lower.includes('as bulanini')) {
    return [{ bulanIni: data.kunjungan.length + 15 }];
  }
  if (lower.includes('count(*) as activecount from peminjaman') || lower.includes('as activecount')) {
    return [{ activeCount: 1 }];
  }
  if (lower.includes('max(nomor_antrean)') || lower.includes('maxantrean')) {
    let list = data.reservasi;
    if (params.length > 0) {
      const bookId = parseInt(params[0], 10);
      list = list.filter(r => r.id_buku === bookId);
    }
    const maxVal = list.reduce((m, r) => Math.max(m, r.nomor_antrean || 0), 0);
    return [{ maxAntrean: maxVal }];
  }
  if (lower.includes('avg(rating)') || lower.includes('avgrating')) {
    return [{ avgRating: 4.80 }];
  }
  if (lower.includes('count(*) as total from eksemplar')) {
    return [{ total: 4 }];
  }
  if (lower.includes('count(*) as tersedia from eksemplar')) {
    return [{ tersedia: 3 }];
  }

  // 4. Monthly Stats & Popular Books
  if (lower.includes('date_format(tanggal_pinjam') || lower.includes('monthlystats')) {
    return [
      { bulan: 'Mei 2026', total: 14 },
      { bulan: 'Jun 2026', total: 20 },
      { bulan: 'Jul 2026', total: 18 },
      { bulan: 'Ags 2026', total: 32 },
      { bulan: 'Sep 2026', total: 28 },
      { bulan: 'Okt 2026', total: 35 }
    ];
  }

  // 5. INSERT INTO anggota
  if (lower.startsWith('insert into anggota')) {
    const id = autoIds.anggota++;
    let newMember;
    if (params.length >= 7) {
      newMember = {
        id_anggota: id,
        nomor_anggota: params[0],
        nama: params[1],
        email: params[2],
        no_telepon: params[3],
        alamat: params[4],
        status_keanggotaan: params[5] || 'Aktif',
        tanggal_daftar: params[6] || new Date().toISOString().split('T')[0],
        created_at: new Date()
      };
    } else {
      newMember = {
        id_anggota: id,
        nomor_anggota: params[0],
        nama: params[1],
        email: params[2] || '',
        no_telepon: params[3] || '',
        alamat: params[4] || '',
        status_keanggotaan: 'Aktif',
        tanggal_daftar: new Date().toISOString().split('T')[0],
        created_at: new Date()
      };
    }
    data.anggota.unshift(newMember);
    return { insertId: id, affectedRows: 1 };
  }

  // 6. INSERT INTO kunjungan
  if (lower.startsWith('insert into kunjungan')) {
    const id = autoIds.kunjungan++;
    const newVisit = {
      id_kunjungan: id,
      id_anggota: parseInt(params[0], 10),
      keperluan: params[1],
      waktu: new Date()
    };
    data.kunjungan.unshift(newVisit);
    return { insertId: id, affectedRows: 1 };
  }

  // 7. INSERT INTO notifikasi
  if (lower.includes('insert into notifikasi')) {
    const id = autoIds.notifikasi++;
    data.notifikasi.unshift({
      id_notifikasi: id,
      id_anggota: params[0],
      jenis_notifikasi: params[1],
      pesan: params[2],
      status_kirim: params[3] || 'Terkirim',
      waktu_kirim: new Date()
    });
    return { insertId: id, affectedRows: 1 };
  }

  // 8. INSERT INTO ulasan
  if (lower.startsWith('insert into ulasan')) {
    const id = autoIds.ulasan++;
    data.ulasan.unshift({
      id_ulasan: id,
      id_anggota: params[0],
      id_buku: params[1],
      rating: params[2],
      ulasan: params[3],
      tanggal_ulasan: new Date()
    });
    return { insertId: id, affectedRows: 1 };
  }

  // 9. INSERT INTO reservasi
  if (lower.startsWith('insert into reservasi')) {
    const id = autoIds.reservasi++;
    let id_anggota = parseInt(params[0], 10);
    let id_buku = parseInt(params[1], 10);
    let tanggal_reservasi = new Date().toISOString().split('T')[0];
    let batas_pengambilan = new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0];
    let nomor_antrean = 1;
    let status_reservasi = 'Siap Diambil';

    if (params.length === 4) {
      batas_pengambilan = params[2];
      nomor_antrean = parseInt(params[3], 10) || 1;
      status_reservasi = 'Menunggu';
    } else if (params.length === 5) {
      batas_pengambilan = params[2];
      nomor_antrean = parseInt(params[3], 10) || 1;
      status_reservasi = params[4] || 'Siap Diambil';
    } else if (params.length >= 6) {
      tanggal_reservasi = params[2];
      batas_pengambilan = params[3];
      nomor_antrean = parseInt(params[4], 10) || 1;
      status_reservasi = params[5] || 'Siap Diambil';
    }

    const newResv = {
      id_reservasi: id,
      id_anggota,
      id_buku,
      tanggal_reservasi,
      batas_pengambilan,
      nomor_antrean,
      status_reservasi,
      created_at: new Date()
    };
    data.reservasi.unshift(newResv);
    return { insertId: id, affectedRows: 1 };
  }

  // 9c. UPDATE reservasi
  if (lower.startsWith('update reservasi')) {
    if (lower.includes("status_reservasi = 'kedaluwarsa (batal)'")) {
      const today = new Date().toISOString().split('T')[0];
      data.reservasi.forEach(r => {
        if (r.status_reservasi === 'Siap Diambil' && r.batas_pengambilan < today) {
          r.status_reservasi = 'Kedaluwarsa (Batal)';
        }
      });
      return { affectedRows: 1 };
    }
    const idMatch = cleanSql.match(/id_reservasi\s*=\s*(\d+)/i);
    const id = idMatch ? parseInt(idMatch[1], 10) : parseInt(params[params.length - 1], 10);
    const r = data.reservasi.find(item => item.id_reservasi === id);
    if (r) {
      if (lower.includes("'selesai (diambil)'") || lower.includes("'selesai'")) {
        r.status_reservasi = 'Selesai (Diambil)';
      } else if (lower.includes("'dibatalkan'")) {
        r.status_reservasi = 'Dibatalkan';
      } else if (lower.includes("'siap diambil'")) {
        r.status_reservasi = 'Siap Diambil';
        if (params.length > 0 && typeof params[0] === 'string' && params[0].includes('-')) {
          r.batas_pengambilan = params[0];
        }
      } else if (lower.includes("'menunggu'")) {
        r.status_reservasi = 'Menunggu';
      } else if (params.length > 0 && typeof params[0] === 'string' && !params[0].includes('-')) {
        r.status_reservasi = params[0];
      }
    }
    return { affectedRows: 1 };
  }

  // 9b. INSERT INTO peminjaman
  if (lower.includes('insert into peminjaman')) {
    const newId = autoIds.peminjaman++;
    let tglPinjam = new Date().toISOString().split('T')[0];
    let tglTempo = new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0];
    let stPinjam = 'Dipinjam';

    if (lower.includes('curdate()')) {
      tglTempo = params[2] || tglTempo;
      stPinjam = params[3] || 'Dipinjam';
    } else {
      tglPinjam = params[2] || tglPinjam;
      tglTempo = params[3] || tglTempo;
      stPinjam = params[4] || 'Dipinjam';
    }

    data.peminjaman.unshift({
      id_peminjaman: newId,
      id_anggota: parseInt(params[0], 10),
      id_petugas: parseInt(params[1], 10) || 1,
      tanggal_pinjam: tglPinjam,
      tanggal_jatuh_tempo: tglTempo,
      status_peminjaman: stPinjam,
      created_at: new Date()
    });
    return { insertId: newId, affectedRows: 1 };
  }

  // 9c. INSERT INTO detail_peminjaman
  if (lower.includes('insert into detail_peminjaman')) {
    const newDetailId = autoIds.detail_peminjaman++;
    const newDetail = {
      id_detail: newDetailId,
      id_peminjaman: parseInt(params[0], 10),
      id_eksemplar: parseInt(params[1], 10),
      kondisi_saat_pinjam: params[2] || 'Baik'
    };
    data.detail_peminjaman.push(newDetail);
    return { insertId: newDetailId, affectedRows: 1 };
  }

  // 10. SELECT * FROM kategori
  if (lower.includes('from kategori')) {
    return data.kategori.slice().sort((a, b) => a.nama_kategori.localeCompare(b.nama_kategori));
  }

  // 11. SELECT * FROM anggota
  if (lower.includes('from anggota')) {
    let list = data.anggota.map(a => {
      const pinjam_aktif = data.peminjaman.filter(p => p.id_anggota === a.id_anggota && p.status_peminjaman === 'Dipinjam').length;
      const total_kunjungan = data.kunjungan.filter(k => k.id_anggota === a.id_anggota).length;
      return { ...a, pinjam_aktif, total_kunjungan };
    });

    if (params.length > 0 && lower.includes('where')) {
      if (lower.includes('id_anggota = ?')) {
        list = list.filter(a => a.id_anggota === parseInt(params[0], 10));
      } else if (lower.includes('like ?')) {
        const val = String(params[0]).replace(/%/g, '').toLowerCase().trim();
        list = list.filter(a =>
          a.nama.toLowerCase().includes(val) ||
          String(a.nomor_anggota || '').toLowerCase().includes(val) ||
          String(a.nisn || '').includes(val) ||
          String(a.email || '').toLowerCase().includes(val)
        );
      } else if (lower.includes('nomor_anggota') || lower.includes('nisn') || lower.includes('email') || lower.includes('nama')) {
        const val = String(params[0]).trim();
        const lowVal = val.toLowerCase();
        list = list.filter(a => 
          String(a.nisn || '') === val || 
          String(a.nomor_anggota || '').toLowerCase() === lowVal || 
          String(a.email || '').toLowerCase() === lowVal ||
          (a.nama && a.nama.toLowerCase() === lowVal) ||
          (a.nama && a.nama.toLowerCase().includes(lowVal) && (String(a.kelas || '').toLowerCase().includes('guru') || lowVal.length >= 4))
        );
      }
    }
    return list;
  }

  // 12. SELECT * FROM kunjungan
  if (lower.includes('from kunjungan')) {
    let list = data.kunjungan.map(k => {
      const m = data.anggota.find(a => a.id_anggota === k.id_anggota);
      return {
        ...k,
        nama_anggota: m ? m.nama : 'Pengunjung Umum',
        nomor_anggota: m ? m.nomor_anggota : '-'
      };
    });
    return list;
  }

  // 13. SELECT buku / katalog
  if (lower.includes('from buku')) {
    let list = data.buku.map(b => {
      const k = data.kategori.find(kat => kat.id_kategori === b.id_kategori);
      const count_tersedia = data.eksemplar.filter(e => e.id_buku === b.id_buku && e.status_ketersediaan === 'Tersedia').length;
      const count_eksemplar = data.eksemplar.filter(e => e.id_buku === b.id_buku).length;
      const total_dipinjam = data.peminjaman.length;
      return {
        ...b,
        nama_kategori: k ? k.nama_kategori : 'Buku Mata Pelajaran',
        count_tersedia: count_tersedia || b.jumlah_tersedia || 40,
        count_eksemplar: count_eksemplar || b.jumlah_buku || 40,
        total_dipinjam
      };
    });

    // 13a. Specific book by ID
    if (lower.includes('where b.id_buku = ?') || lower.includes('where id_buku = ?')) {
      return list.filter(b => b.id_buku === parseInt(params[0], 10));
    }

    // 13b. Filter by lokasi_rak
    if (lower.includes('lokasi_rak = ?') || lower.includes('b.lokasi_rak = ?')) {
      const rakParam = params.find(p => typeof p === 'string' && (p.toLowerCase().includes('rak') || p.toLowerCase().includes('kelas')));
      if (rakParam) {
        list = list.filter(b => b.lokasi_rak && b.lokasi_rak.toLowerCase().trim() === rakParam.toLowerCase().trim());
      }
    } else if (lower.includes("lokasi_rak = '") || lower.includes("b.lokasi_rak = '")) {
      const match = cleanSql.match(/lokasi_rak\s*=\s*'([^']+)'/i);
      if (match) {
        list = list.filter(b => b.lokasi_rak && b.lokasi_rak.toLowerCase().trim() === match[1].toLowerCase().trim());
      }
    }

    // 13c. Filter by id_kategori
    if (lower.includes('b.id_kategori = ?') || lower.includes('id_kategori = ?')) {
      const katParam = params.find(p => typeof p === 'number' || (!isNaN(parseInt(p, 10)) && !String(p).includes('%') && !String(p).toLowerCase().includes('rak')));
      if (katParam !== undefined) {
        list = list.filter(b => b.id_kategori === parseInt(katParam, 10));
      }
    } else if (lower.includes('id_kategori = ') || lower.includes('b.id_kategori = ')) {
      const match = cleanSql.match(/id_kategori\s*=\s*(\d+)/i);
      if (match) {
        list = list.filter(b => b.id_kategori === parseInt(match[1], 10));
      }
    }

    // 13d. Search query (LIKE ?)
    if (lower.includes('like ?')) {
      const searchParam = params.find(p => typeof p === 'string' && p.startsWith('%') && p.endsWith('%'));
      if (searchParam) {
        const rawKw = searchParam.replace(/%/g, '').trim().toLowerCase();
        if (rawKw === 'kelas x') {
          // Strictly only Kelas X books! Must NOT match Kelas XI or Kelas XII!
          list = list.filter(b => {
            const isX = (b.judul && /\bkelas\s+x\b/i.test(b.judul)) || (b.lokasi_rak && /kelas\s+x\b/i.test(b.lokasi_rak));
            const notXI_XII = !/\bkelas\s+xi\b/i.test(b.judul || '') && !/\bkelas\s+xii\b/i.test(b.judul || '') && !/\bkelas\s+xi\b/i.test(b.lokasi_rak || '') && !/\bkelas\s+xii\b/i.test(b.lokasi_rak || '');
            return isX && notXI_XII;
          });
        } else if (rawKw === 'kelas xi') {
          list = list.filter(b => (b.judul && /\bkelas\s+xi\b/i.test(b.judul)) || (b.lokasi_rak && /kelas\s+xi\b/i.test(b.lokasi_rak)));
        } else if (rawKw === 'kelas xii') {
          list = list.filter(b => (b.judul && /\bkelas\s+xii\b/i.test(b.judul)) || (b.lokasi_rak && /kelas\s+xii\b/i.test(b.lokasi_rak)));
        } else {
          list = list.filter(b => 
            (b.judul && b.judul.toLowerCase().includes(rawKw)) ||
            (b.pengarang && b.pengarang.toLowerCase().includes(rawKw)) ||
            (b.isbn && b.isbn.toLowerCase().includes(rawKw)) ||
            (b.lokasi_rak && b.lokasi_rak.toLowerCase().includes(rawKw))
          );
        }
      }
    }

    if (lower.includes('limit 4')) {
      return list.slice(0, 4);
    }
    if (lower.includes('limit 5')) {
      return list.slice(0, 5);
    }
    return list;
  }

  // 14. SELECT eksemplar
  if (lower.includes('from eksemplar')) {
    let list = data.eksemplar.map(e => {
      const b = data.buku.find(bk => bk.id_buku === e.id_buku);
      return {
        ...e,
        id_buku: e.id_buku,
        judul: b ? b.judul : 'Buku Pelajaran',
        judul_buku: b ? b.judul : 'Buku Pelajaran',
        pengarang: b ? b.pengarang : '-',
        penerbit: b ? b.penerbit : '-',
        nomor_panggil: b ? b.nomor_panggil : '',
        lokasi_rak: b ? b.lokasi_rak : 'Rak Buku',
        cover: b ? b.cover : null
      };
    });
    if (lower.includes("status_ketersediaan = 'tersedia'") || lower.includes("status_ketersediaan = ?")) {
      list = list.filter(e => e.status_ketersediaan === 'Tersedia');
    }
    if (lower.includes('where id_buku = ?') || lower.includes('where e.id_buku = ?')) {
      const idBukuParam = parseInt(params[0], 10);
      list = list.filter(e => e.id_buku === idBukuParam);
    } else if (lower.includes('id_buku = ') || lower.includes('e.id_buku = ')) {
      const match = cleanSql.match(/id_buku\s*=\s*(\d+)/i);
      if (match) {
        list = list.filter(e => e.id_buku === parseInt(match[1], 10));
      }
    }
    if (lower.includes('where kode_eksemplar = ?') || lower.includes('where e.kode_eksemplar = ?')) {
      const codeParam = String(params[0]).trim().toLowerCase();
      list = list.filter(e => e.kode_eksemplar && e.kode_eksemplar.toLowerCase() === codeParam);
    } else if (lower.includes("kode_eksemplar = '") || lower.includes("e.kode_eksemplar = '")) {
      const match = cleanSql.match(/kode_eksemplar\s*=\s*'([^']+)'/i);
      if (match) {
        list = list.filter(e => e.kode_eksemplar && e.kode_eksemplar.toLowerCase() === match[1].toLowerCase().trim());
      }
    }
    if (lower.includes('order by b.judul asc') || lower.includes('order by b.judul')) {
      list.sort((a, b) => (a.judul || '').localeCompare(b.judul || ''));
    }
    return list;
  }

  // 15. SELECT ulasan
  if (lower.includes('from ulasan')) {
    let list = data.ulasan.map(u => {
      const m = data.anggota.find(a => a.id_anggota === u.id_anggota);
      return {
        ...u,
        nama_anggota: m ? m.nama : 'Anggota',
        nomor_anggota: m ? m.nomor_anggota : '-'
      };
    });
    if (lower.includes('where u.id_buku = ?') || lower.includes('where id_buku = ?')) {
      list = list.filter(u => u.id_buku === parseInt(params[0], 10));
    }
    return list;
  }

  // 16. SELECT reservasi
  if (lower.includes('from reservasi')) {
    let list = data.reservasi.map(r => {
      const a = data.anggota.find(m => m.id_anggota === r.id_anggota);
      const b = data.buku.find(bk => bk.id_buku === r.id_buku);
      return {
        ...r,
        nama_anggota: a ? a.nama : 'Siswa',
        nomor_anggota: a ? a.nomor_anggota : '-',
        no_telepon: a ? a.no_telepon : '081234567801',
        nisn: a ? a.nisn : (a ? a.nomor_anggota : '-'),
        judul_buku: b ? b.judul : 'Buku',
        pengarang: b ? b.pengarang : '',
        jumlah_tersedia: b ? b.jumlah_tersedia : 0,
        lokasi_rak: b ? b.lokasi_rak : 'Rak Buku',
        cover: b ? b.cover : null
      };
    });

    if (lower.includes('where r.id_reservasi = ?') || lower.includes('where id_reservasi = ?')) {
      return list.filter(r => r.id_reservasi == params[0]);
    }
    if (lower.includes('id_anggota = ?') && lower.includes('id_buku = ?')) {
      const angId = parseInt(params[0], 10);
      const bId = parseInt(params[1], 10);
      return list.filter(r => r.id_anggota === angId && r.id_buku === bId && (r.status_reservasi === 'Menunggu' || r.status_reservasi === 'Siap Diambil'));
    }
    if (lower.includes('id_anggota = ?') || lower.includes('r.id_anggota = ?')) {
      const angId = parseInt(params[0], 10);
      list = list.filter(r => r.id_anggota === angId);
    }
    if (lower.includes('r.status_reservasi = ?') || lower.includes('status_reservasi = ?')) {
      const stParam = params.find(p => typeof p === 'string' && ['Menunggu', 'Siap Diambil', 'Selesai', 'Dibatalkan'].includes(p));
      if (stParam) {
        list = list.filter(r => r.status_reservasi === stParam);
      }
    }
    if (lower.includes("status_reservasi in ('menunggu', 'siap diambil')")) {
      list = list.filter(r => r.status_reservasi === 'Menunggu' || r.status_reservasi === 'Siap Diambil');
    }
    if (lower.includes('order by r.id_reservasi desc')) {
      list.sort((a, b) => b.id_reservasi - a.id_reservasi);
    }
    if (lower.includes('limit 5')) {
      return list.slice(0, 5);
    }
    return list;
  }

  // 18b. SELECT FROM detail_peminjaman
  if (lower.includes('from detail_peminjaman')) {
    let list = data.detail_peminjaman.map(dp => {
      const p = data.peminjaman.find(item => item.id_peminjaman === dp.id_peminjaman) || {};
      const a = data.anggota.find(m => m.id_anggota === p.id_anggota) || {};
      const eks = data.eksemplar.find(e => e.id_eksemplar === dp.id_eksemplar) || {};
      const b = data.buku.find(bk => bk.id_buku === eks.id_buku) || {};
      const pg = data.pengembalian.find(item => item.id_detail === dp.id_detail);
      const k = pg ? data.kerusakan.find(item => item.id_pengembalian === pg.id_pengembalian) : null;
      return {
        ...dp,
        id_peminjaman: p.id_peminjaman,
        tanggal_pinjam: p.tanggal_pinjam,
        tanggal_jatuh_tempo: p.tanggal_jatuh_tempo,
        id_anggota: a.id_anggota,
        nama_anggota: a.nama || 'Anggota',
        nomor_anggota: a.nomor_anggota || '-',
        id_eksemplar: eks.id_eksemplar || dp.id_eksemplar,
        kode_eksemplar: eks.kode_eksemplar || 'SMAN5/2021/X/INF/002-B',
        kondisi_sebelum: dp.kondisi_saat_pinjam || 'Baik',
        kondisi_saat_pinjam: dp.kondisi_saat_pinjam || 'Baik',
        kondisi_sekarang: eks.kondisi || 'Baik',
        id_buku: b.id_buku || 2,
        judul_buku: p.judul_buku || b.judul || 'Informatika untuk SMA Kelas X',
        pengarang: b.pengarang || 'Kemendikbudristek RI',
        id_pengembalian: pg ? pg.id_pengembalian : null,
        tanggal_kembali: pg ? pg.tanggal_kembali : null,
        denda_keterlambatan: pg ? pg.denda_keterlambatan : 0,
        total_denda: pg ? pg.total_denda : 0,
        status_denda: pg ? pg.status_denda : 'Bebas Denda',
        kondisi_saat_kembali: pg ? pg.kondisi_saat_kembali : null,
        id_kerusakan: k ? k.id_kerusakan : null,
        tingkat_kerusakan: k ? k.tingkat_kerusakan : null,
        biaya_ganti: k ? k.biaya_ganti : 0
      };
    });

    if (lower.includes('where dp.id_peminjaman = ?')) {
      const pid = parseInt(params[0], 10);
      return list.filter(item => item.id_peminjaman === pid);
    }
    if (lower.includes('where dp.id_detail = ?')) {
      const did = parseInt(params[0], 10);
      return list.filter(item => item.id_detail === did);
    }
    if (lower.includes('where p.id_anggota = ?') || lower.includes('where id_anggota = ?')) {
      const aid = parseInt(params[0], 10);
      let filtered = list.filter(item => item.id_anggota === aid);
      if (lower.includes('id_pengembalian is null')) {
        filtered = filtered.filter(item => !item.id_pengembalian);
      }
      return filtered;
    }
    return list;
  }

  // 18c. SELECT FROM pengembalian
  if (lower.includes('from pengembalian')) {
    let list = data.pengembalian.map(pg => {
      const dp = data.detail_peminjaman.find(d => d.id_detail === pg.id_detail) || {};
      const p = data.peminjaman.find(item => item.id_peminjaman === dp.id_peminjaman) || {};
      const a = data.anggota.find(m => m.id_anggota === p.id_anggota) || {};
      const eks = data.eksemplar.find(e => e.id_eksemplar === dp.id_eksemplar) || {};
      const b = data.buku.find(bk => bk.id_buku === eks.id_buku) || {};
      const pt = data.petugas.find(item => item.id_petugas === pg.id_petugas) || {};
      const k = data.kerusakan.find(item => item.id_pengembalian === pg.id_pengembalian);
      return {
        ...pg,
        kondisi_saat_pinjam: dp.kondisi_saat_pinjam || 'Baik',
        kode_eksemplar: eks.kode_eksemplar || 'SMAN5/2021/X/INF/002-B',
        judul_buku: p.judul_buku || b.judul || 'Informatika untuk SMA Kelas X',
        nama_anggota: a.nama || 'Anggota',
        nomor_anggota: a.nomor_anggota || '-',
        nama_petugas: pt.nama || 'Laurensius H. Huler, S.Pd., MM',
        tanggal_pinjam: p.tanggal_pinjam || '2026-10-18',
        tanggal_jatuh_tempo: p.tanggal_jatuh_tempo || '2026-10-25',
        tingkat_kerusakan: k ? k.tingkat_kerusakan : null,
        biaya_ganti: k ? k.biaya_ganti : 0
      };
    });
    return list;
  }

  // 18d. INSERT INTO pengembalian
  if (lower.startsWith('insert into pengembalian')) {
    const newId = autoIds.pengembalian++;
    const detailId = parseInt(params[0], 10);
    const idPetugas = parseInt(params[1], 10) || 1;
    const tglKembali = params[2] || new Date().toISOString().split('T')[0];
    const hariTerlambat = parseInt(params[3], 10) || 0;
    const kondisi = params[4] || 'Baik';
    const denda = parseInt(params[5], 10) || 0;
    const totalDenda = parseInt(params[6], 10) || 0;
    const statusDenda = params[7] || 'Bebas Denda Finansial';

    const newRet = {
      id_pengembalian: newId,
      id_detail: detailId,
      id_petugas: idPetugas,
      tanggal_kembali: tglKembali,
      hari_terlambat: hariTerlambat,
      kondisi_saat_kembali: kondisi,
      denda_keterlambatan: denda,
      total_denda: totalDenda,
      status_denda: statusDenda
    };
    data.pengembalian.unshift(newRet);

    const dp = data.detail_peminjaman.find(d => d.id_detail === detailId);
    if (dp) {
      const p = data.peminjaman.find(item => item.id_peminjaman === dp.id_peminjaman);
      if (p) {
        p.status_peminjaman = 'Selesai';
        p.tanggal_kembali = tglKembali;
      }
    }
    return { insertId: newId, affectedRows: 1 };
  }

  // 17. SELECT notifikasi
  if (lower.includes('from notifikasi')) {
    return data.notifikasi.map(n => {
      const a = data.anggota.find(m => m.id_anggota === n.id_anggota);
      return {
        ...n,
        nama_anggota: a ? a.nama : 'Siswa',
        nomor_anggota: a ? a.nomor_anggota : '-',
        no_telepon: a ? a.no_telepon : '-'
      };
    });
  }

  // 18. SELECT peminjaman
  if (lower.includes('from peminjaman')) {
    let list = data.peminjaman.map(p => {
      const a = data.anggota.find(m => m.id_anggota === p.id_anggota);
      const dp = data.detail_peminjaman.find(d => d.id_peminjaman === p.id_peminjaman);
      const eks = dp ? data.eksemplar.find(e => e.id_eksemplar === dp.id_eksemplar) : null;
      const b = eks ? data.buku.find(bk => bk.id_buku === eks.id_buku) : null;
      return {
        ...p,
        nama_anggota: a ? a.nama : 'Siswa',
        nomor_anggota: a ? a.nomor_anggota : '-',
        no_telepon: a ? a.no_telepon : '081234567801',
        email: a ? a.email : '',
        judul_buku: p.judul_buku || (b ? b.judul : 'Buku Pelajaran'),
        daftar_buku: p.judul_buku || (b ? b.judul : 'Buku Pelajaran'),
        kode_eksemplar: eks ? eks.kode_eksemplar : '-',
        daftar_kode: eks ? eks.kode_eksemplar : '-',
        tanggal_kembali: p.tanggal_kembali || null,
        nama_petugas: 'Nobertus Wadu Mola, S.Sos',
        total_item: dp ? 1 : 1
      };
    });

    if (lower.includes('where p.id_peminjaman = ?')) {
      return list.filter(p => p.id_peminjaman == params[0]);
    }
    if (lower.includes('where p.id_anggota = ?') || lower.includes('where id_anggota = ?')) {
      let filtered = list.filter(p => p.id_anggota == params[0]);
      if (lower.includes('id_pengembalian is null')) {
        filtered = filtered.filter(p => p.status_peminjaman === 'Dipinjam' && !p.tanggal_kembali);
      }
      return filtered;
    }
    return list;
  }

  // 19. SELECT petugas
  if (lower.includes('from petugas')) {
    if (lower.includes('where username = ?')) {
      const u = params[0] ? String(params[0]).toLowerCase().trim() : '';
      return data.petugas.filter(p => p.username === u || (p.alias && p.alias.includes(u)));
    }
    if (lower.includes('where id_petugas = ?')) {
      return data.petugas.filter(p => p.id_petugas == params[0]);
    }
    if (lower.includes('where peran = ?')) {
      return data.petugas.filter(p => p.peran.toLowerCase() === String(params[0]).toLowerCase());
    }
    return data.petugas;
  }

  // 19b. Petugas CRUD
  if (lower.includes('insert into petugas')) {
    const newId = autoIds.petugas++;
    const newP = {
      id_petugas: newId,
      nama: params[0],
      username: params[1],
      password: params[2],
      peran: params[3] || 'Pustakawan',
      jabatan: 'Staf Perpustakaan',
      nip: '-',
      foto: '/uploads/petugas/default.png',
      created_at: new Date()
    };
    data.petugas.push(newP);
    return { insertId: newId, affectedRows: 1 };
  }

  if (lower.includes('update petugas')) {
    const id = parseInt(params[params.length - 1], 10);
    const p = data.petugas.find(pt => pt.id_petugas === id);
    if (p) {
      p.nama = params[0] || p.nama;
      p.peran = params[1] || p.peran;
      if (params.length >= 3 && params[2] && typeof params[2] === 'string' && params[2].startsWith('$2')) {
        p.password = params[2];
      }
    }
    return { affectedRows: 1 };
  }

  if (lower.includes('delete from petugas')) {
    const id = parseInt(params[0], 10);
    data.petugas = data.petugas.filter(pt => pt.id_petugas !== id);
    return { affectedRows: 1 };
  }

  // 20. PINJAM KELAS QUERIES
  if (lower.includes('from pinjam_kelas')) {
    let list = [...data.pinjam_kelas];
    if (lower.includes('between ? and ?')) {
      const start = params[0];
      const end = params[1];
      list = list.filter(item => {
        const itemDate = (item.tanggal instanceof Date) ? item.tanggal.toISOString().split('T')[0] : String(item.tanggal || '').split('T')[0];
        return itemDate >= start && itemDate <= end;
      });
      if (params.length > 2 && params[2] && params[2] !== 'Semua') {
        const kls = String(params[2]).toLowerCase();
        list = list.filter(item => item.kelas && item.kelas.toLowerCase() === kls);
      }
      return list;
    }
    if (lower.includes('where 1=1')) {
      params.forEach(p => {
        if (!p) return;
        const strP = String(p).toLowerCase();
        // check if date
        if (p.match && p.match(/^\d{4}-\d{2}-\d{2}$/)) {
          list = list.filter(item => {
            const itemDate = (item.tanggal instanceof Date) ? item.tanggal.toISOString().split('T')[0] : String(item.tanggal || '').split('T')[0];
            return itemDate === p;
          });
        } else if (strP.startsWith('%') && strP.endsWith('%')) {
          const kw = strP.replace(/%/g, '');
          list = list.filter(item =>
            (item.nama_murid && item.nama_murid.toLowerCase().includes(kw)) ||
            (item.judul_buku && item.judul_buku.toLowerCase().includes(kw)) ||
            (item.nama_guru && item.nama_guru.toLowerCase().includes(kw))
          );
        } else if (['sedang dipinjam di kelas', 'sudah dikembalikan'].includes(strP)) {
          list = list.filter(item => item.status.toLowerCase() === strP);
        } else if (strP.startsWith('x-') || strP.startsWith('xi-') || strP.startsWith('xii-')) {
          list = list.filter(item => item.kelas.toLowerCase() === strP);
        }
      });
    }
    return list;
  }

  if (lower.includes('insert into pinjam_kelas')) {
    const newId = autoIds.pinjam_kelas++;
    const newRecord = {
      id_pinjam_kelas: newId,
      tanggal: params[0],
      jam_pinjam: params[1],
      nama_murid: params[2],
      kelas: params[3],
      judul_buku: params[4],
      nama_guru: params[5],
      jumlah: parseInt(params[6], 10) || 1,
      status: 'Sedang Dipinjam di Kelas',
      waktu_kembali: null,
      catatan: params[7] || ''
    };
    data.pinjam_kelas.unshift(newRecord);
    return { insertId: newId, affectedRows: 1 };
  }

  if (lower.includes('update pinjam_kelas')) {
    const id = parseInt(params[0], 10);
    const rec = data.pinjam_kelas.find(r => r.id_pinjam_kelas === id);
    if (rec) {
      rec.status = 'Sudah Dikembalikan';
      rec.waktu_kembali = new Date();
    }
    return { affectedRows: 1 };
  }

  if (lower.includes('delete from pinjam_kelas')) {
    const id = parseInt(params[0], 10);
    data.pinjam_kelas = data.pinjam_kelas.filter(r => r.id_pinjam_kelas !== id);
    return { affectedRows: 1 };
  }

  // 17. INSERT INTO buku
  if (lower.includes('insert into buku')) {
    const newId = (autoIds.buku || 20) + 1;
    autoIds.buku = newId;
    let bObj = {
      id_buku: newId,
      isbn: params[0] || '',
      judul: params[1] || 'Buku Baru',
      pengarang: params[2] || '',
      tahun_terbit: params[3] || 2024,
      id_kategori: parseInt(params[4], 10) || 1,
      lokasi_rak: 'Rak Buku Kelas X',
      jumlah_buku: 4,
      jumlah_tersedia: 4,
      rating_rata_rata: '0.0',
      cover: '/uploads/covers/default.png'
    };
    if (params.length >= 10) {
      bObj.lokasi_rak = params[5] || 'Rak Buku Kelas X';
      bObj.jumlah_buku = parseInt(params[6], 10) || 4;
      bObj.jumlah_tersedia = parseInt(params[7], 10) || 4;
      bObj.deskripsi = params[8] || '';
      bObj.cover = params[9] || '/uploads/covers/default.png';
    } else {
      bObj.lokasi_rak = 'Rak Buku Kelas X';
      bObj.jumlah_buku = parseInt(params[5], 10) || 4;
      bObj.jumlah_tersedia = parseInt(params[6], 10) || 4;
      bObj.deskripsi = params[7] || '';
      bObj.cover = params[8] || '/uploads/covers/default.png';
    }
    data.buku.unshift(bObj);
    return { insertId: newId, affectedRows: 1 };
  }

  // 17b. UPDATE eksemplar
  if (lower.includes('update eksemplar')) {
    const eksId = parseInt(params[params.length - 1], 10);
    const eks = data.eksemplar.find(e => e.id_eksemplar === eksId);
    if (eks) {
      if (lower.includes('kondisi = ?') && lower.includes('status_ketersediaan = ?')) {
        eks.kondisi = params[0] || eks.kondisi;
        eks.status_ketersediaan = params[1] || eks.status_ketersediaan;
      } else if (lower.includes("status_ketersediaan = 'dipinjam'")) {
        eks.status_ketersediaan = 'Dipinjam';
      } else if (lower.includes("status_ketersediaan = 'tersedia'")) {
        eks.status_ketersediaan = 'Tersedia';
      } else if (lower.includes('status_ketersediaan = ?')) {
        eks.status_ketersediaan = params[0] || eks.status_ketersediaan;
      }
    }
    return { affectedRows: 1 };
  }

  // 18. UPDATE buku
  if (lower.includes('update buku')) {
    const bookId = parseInt(params[params.length - 1], 10);
    const b = data.buku.find(item => item.id_buku === bookId);
    if (b) {
      if (lower.includes('jumlah_tersedia = greatest(jumlah_tersedia - 1, 0)')) {
        b.jumlah_tersedia = Math.max((b.jumlah_tersedia !== undefined ? b.jumlah_tersedia : 4) - 1, 0);
        return { affectedRows: 1 };
      }
      if (lower.includes('jumlah_tersedia = jumlah_tersedia + 1')) {
        b.jumlah_tersedia = (b.jumlah_tersedia || 0) + 1;
        return { affectedRows: 1 };
      }
      if (lower.includes('jumlah_tersedia = ?')) {
        b.jumlah_tersedia = parseInt(params[0], 10) || 0;
        return { affectedRows: 1 };
      }
      b.isbn = params[0] !== undefined ? params[0] : b.isbn;
      b.judul = params[1] !== undefined ? params[1] : b.judul;
      b.pengarang = params[2] !== undefined ? params[2] : b.pengarang;
      b.tahun_terbit = params[3] !== undefined ? params[3] : b.tahun_terbit;
      b.id_kategori = params[4] !== undefined ? parseInt(params[4], 10) : b.id_kategori;
      if (params.length >= 7) {
        b.lokasi_rak = params[5] !== undefined ? params[5] : b.lokasi_rak;
        b.deskripsi = params[6] !== undefined ? params[6] : b.deskripsi;
      }
      if (params.length >= 8 && typeof params[params.length - 2] === 'string' && params[params.length - 2].startsWith('/uploads/')) {
        b.cover = params[params.length - 2];
      }
    }
    return { affectedRows: 1 };
  }

  // 19. DELETE FROM buku
  if (lower.includes('delete from buku')) {
    const id = parseInt(params[0], 10);
    data.buku = data.buku.filter(b => b.id_buku !== id);
    data.eksemplar = data.eksemplar.filter(e => e.id_buku !== id);
    return { affectedRows: 1 };
  }

  // Fallback generic
  return [];
}

module.exports = {
  data,
  executeMockQuery
};
