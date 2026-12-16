const bcrypt = require('bcryptjs');
const { newUuid, isUuid, sameId } = require('./uuid');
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
      id_petugas: 'df2bf767-2f1b-4ac4-b680-7855afbf745d',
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
      id_petugas: 'ed24dfb4-2793-480b-9573-85c6605e6991',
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
      id_petugas: '9252d68f-6a8e-43e8-881b-c79478eceab5',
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
      id_petugas: '75eaac24-7db0-42aa-bb6a-15691bbecd66',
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
      id_petugas: '050f7df7-4661-4462-8cc5-f8a14f6685b7',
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
      id_petugas: '05f166ff-87da-44e7-aa54-deda5fafb9c0',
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
    { id_kategori: '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26', nama_kategori: 'Buku Mata Pelajaran' },
    { id_kategori: '76af1967-f571-4c1c-9da0-984d845a48ae', nama_kategori: 'Fiksi' }
  ],
  anggota: [
    ...realStudents,
    ...realTeachers,
    ...realTendik
  ],
  buku: [
  {
    "id_buku": '5873cda7-2d0b-4c71-b1e1-e403c307f4bc',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'b0c03709-9107-468b-b77f-890eee1d229a',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'd104584f-c265-4748-bbc7-6262ade57926',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'df03e438-4e6d-4c89-95ec-bb767d5b97ea',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'eb0636f8-e82f-4ef4-914a-e5e39e2d7980',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '18bb426a-55ca-4490-8d35-45e5d59ac928',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '5767280b-9863-43d4-a2a4-c97031d654a1',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'b98cc443-5ddf-4528-854b-e86d36b9ef6b',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '76a51caf-2b0f-48e1-a177-c6f273f9d0a0',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '5ab2a0fd-70e6-49ee-aaaa-d5f55f38f178',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '83878eba-8e3a-4879-9cb2-caee3f0a9880',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '0721f536-3738-4531-a997-c9397eb0a397',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'a7a83331-fbe9-4fc3-8b31-8622fdf09f63',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '6d3b4cbc-4f08-4f11-b633-21e123749a27',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '4c2ecc92-714c-452a-b5df-8c148c8c8834',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '47afbb4b-46e1-4ae3-911d-cddd179ecfc8',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'def3ee2f-00f4-492a-b8c7-53a290d24ad6',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '59b9b343-96ca-4965-b2e8-92737798286a',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'e6a395b1-af05-4771-92fe-fef6df32e1c4',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '86468013-d412-407f-8a17-26000ef51461',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '82acd2ba-fe50-4c3b-bdbe-256439d2039b',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'fb0e16bd-2263-4928-a254-d6b4c9981100',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '81b9fa58-29c2-47dc-ab8c-2514021a362e',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '7fdd70f0-3bc7-4ac5-9f1b-d5f7a1dd0526',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '905a65fb-b171-4a76-8107-712e6ebaa3a9',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '5edef00c-02e0-402b-93ec-e4daef88a0b0',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '62d7393a-ee1e-4012-a43c-aac46037e72e',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '397907b1-939d-48ea-8341-0167bce1db92',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'a44ce728-4fd6-43bf-8540-a2fea74a3b28',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '7ebff364-8416-4dd9-ac2b-757735b54f62',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'b31f1ad3-76b9-4705-a769-aa2786ad1951',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '3b41c98c-5171-4eec-b9e0-1748c8ec2a65',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '36153608-acfc-4f70-a798-29622f3d7259',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'a132b772-103b-49e1-8e0a-6e8765635f09',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '70b0c1df-619b-4b04-a5dc-1833b45cccb3',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'c0edbe80-f2e0-4c39-a6e6-a40ac4ca4c39',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '0dfae94e-7ebd-4470-b6c3-69bbebeac6e0',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '1051326c-54d4-4147-b760-3fae29334efe',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '8f3fa26b-e946-4137-a75f-4de037e88dd7',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '19b2272d-707b-4068-ad13-b1f7812a4aa7',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'ab05c2c6-2442-40ed-8f34-4fdd1624382d',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '5776601e-ea1c-4103-9f46-eb14b8b6ebe8',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '1922dbd4-d4cb-4a49-a97c-f724929757b8',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'ea79c4ad-d14c-4f39-a908-75ce00302377',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'db63927c-ee51-47f1-b636-8bf75766c830',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '0e67ac42-2b38-430b-a1a6-54165a24fbe3',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '43959f28-94f6-4e13-aecd-e13631355152',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'bb5d4daf-47f6-4201-acd3-a200a195a153',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '77941ea2-66f2-4e68-830c-54a3ebc1c130',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '7a0168e5-0c72-4e5a-99a0-04f603f41ceb',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '30188eb3-4ba9-4967-b7b1-b00a4676e2e2',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '1a011179-0524-402a-ba8b-0bd14b5a6b06',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '6b0c9251-1966-43a0-8d75-c5e057543341',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'b72c51d9-a98e-4ad5-a8c1-f0120d12d451',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '1ae56529-6dd4-447c-8dfc-04a2128f0a4d',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '6d067aa3-d33b-40a8-bfda-ef5defc4f8cd',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '78d6bb8f-7390-47fb-8312-4eb54fda4903',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '950936c3-091e-4fe5-be1a-7d940affb250',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": 'fdc7262a-58df-4aa6-9bb2-dfbfe19045eb',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '047465f0-ec2c-4a88-ac3c-66d391dfccd7',
    "id_kategori": '8c6e0b2c-6e85-4da1-a7a8-cb9d4f58df26',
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
    "id_buku": '1368e1b4-9e77-47ad-b0e7-20266f84f93b',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_buku": '192a704e-e63c-4e91-83fa-00b15eb6a9ed',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_buku": '64ee554a-c1d2-4531-9f66-f48185c806e5',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_buku": '4828f715-e284-4e9f-b68f-d89b2db05727',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_buku": 'ae509b53-0479-4c3e-92d9-5c52f2a571a9',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_buku": 'f4eb1854-efd2-441b-aa72-f794d3e5193d',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_buku": '69117cf6-eb2c-484c-909f-4a4c9facea8d',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_buku": '16e97833-bf9c-4b64-b3c7-01656ae59d82',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_buku": 'd63134fc-165c-4b20-bb0f-679977be6031',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_buku": '24b8f4ec-879e-4b2f-be40-07a93ca47f5f',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_buku": 'b18ecab3-85a3-460a-8bf5-ddc56c0e0961',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_buku": 'c16a05e4-317e-40a2-a716-75e7e34ccd58',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_buku": '72f85209-483e-4602-85ee-c760cb5ae000',
    "id_kategori": '76af1967-f571-4c1c-9da0-984d845a48ae',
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
    "id_eksemplar": 'c227f4a2-c315-4c20-8d4b-31001000e1b4',
    "id_buku": '5873cda7-2d0b-4c71-b1e1-e403c307f4bc',
    "kode_eksemplar": "SMAN5/2024/XI/MAT/001-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'c3616280-5f88-4e0d-a27c-36620feb873f',
    "id_buku": '5873cda7-2d0b-4c71-b1e1-e403c307f4bc',
    "kode_eksemplar": "SMAN5/2024/XI/MAT/001-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '09ddcc1e-72ba-4e92-82b2-e53f810c1e20',
    "id_buku": '5873cda7-2d0b-4c71-b1e1-e403c307f4bc',
    "kode_eksemplar": "SMAN5/2024/XI/MAT/001-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '70c0a30c-4b72-45bb-a115-267b8787e087',
    "id_buku": '5873cda7-2d0b-4c71-b1e1-e403c307f4bc',
    "kode_eksemplar": "SMAN5/2024/XI/MAT/001-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'b958d8da-174a-4ae8-bfd1-44befd0c4f36',
    "id_buku": 'b0c03709-9107-468b-b77f-890eee1d229a',
    "kode_eksemplar": "SMAN5/2021/X/INF/002-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Dipinjam"
  },
  {
    "id_eksemplar": '75cd0bea-b3d8-40cb-8534-0abc2b3920ef',
    "id_buku": 'b0c03709-9107-468b-b77f-890eee1d229a',
    "kode_eksemplar": "SMAN5/2021/X/INF/002-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '3f198c67-f08f-4000-a8f7-4ecbe2ed7c08',
    "id_buku": 'b0c03709-9107-468b-b77f-890eee1d229a',
    "kode_eksemplar": "SMAN5/2021/X/INF/002-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '8b1ecba6-1e72-40c0-91c1-7f1155f8e950',
    "id_buku": 'b0c03709-9107-468b-b77f-890eee1d229a',
    "kode_eksemplar": "SMAN5/2021/X/INF/002-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4c4b19b5-7814-4fc4-b1df-f2ebfa1987db',
    "id_buku": 'd104584f-c265-4748-bbc7-6262ade57926',
    "kode_eksemplar": "SMAN5/2024/XI/FIS/003-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'abbb7849-9868-435d-870f-9137a4c22a87',
    "id_buku": 'd104584f-c265-4748-bbc7-6262ade57926',
    "kode_eksemplar": "SMAN5/2024/XI/FIS/003-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'f5587def-0aa9-4d38-bf26-873f2aaefa21',
    "id_buku": 'd104584f-c265-4748-bbc7-6262ade57926',
    "kode_eksemplar": "SMAN5/2024/XI/FIS/003-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'a4415afd-3f0e-4a66-b902-ad19a16dadd1',
    "id_buku": 'd104584f-c265-4748-bbc7-6262ade57926',
    "kode_eksemplar": "SMAN5/2024/XI/FIS/003-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '98fa9062-b01e-4fa8-af5b-97b106c6d248',
    "id_buku": 'df03e438-4e6d-4c89-95ec-bb767d5b97ea',
    "kode_eksemplar": "SMAN5/2023/X/KIM/006-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '15f163c7-a459-476e-a189-6610f3fe194c',
    "id_buku": 'df03e438-4e6d-4c89-95ec-bb767d5b97ea',
    "kode_eksemplar": "SMAN5/2023/X/KIM/006-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '51e48891-03b3-4866-b032-9ab07a7e6d0c',
    "id_buku": 'df03e438-4e6d-4c89-95ec-bb767d5b97ea',
    "kode_eksemplar": "SMAN5/2023/X/KIM/006-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '85f76e29-bee2-49b6-9a7d-5cea8643673f',
    "id_buku": 'df03e438-4e6d-4c89-95ec-bb767d5b97ea',
    "kode_eksemplar": "SMAN5/2023/X/KIM/006-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '84c0adcb-1d0c-49ef-b929-12bab185a341',
    "id_buku": 'eb0636f8-e82f-4ef4-914a-e5e39e2d7980',
    "kode_eksemplar": "SMAN5/2023/X/EKO/007-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '538162b6-63d4-49d4-b5db-bdce13148d65',
    "id_buku": 'eb0636f8-e82f-4ef4-914a-e5e39e2d7980',
    "kode_eksemplar": "SMAN5/2023/X/EKO/007-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '3f9950b8-7510-4988-88ae-95dc02e2f4c4',
    "id_buku": 'eb0636f8-e82f-4ef4-914a-e5e39e2d7980',
    "kode_eksemplar": "SMAN5/2023/X/EKO/007-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '27315515-ba5d-44b6-9d25-e22307257981',
    "id_buku": 'eb0636f8-e82f-4ef4-914a-e5e39e2d7980',
    "kode_eksemplar": "SMAN5/2023/X/EKO/007-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4fad52b3-caba-4843-8348-dde9b1869e33',
    "id_buku": '18bb426a-55ca-4490-8d35-45e5d59ac928',
    "kode_eksemplar": "SMAN5/2022/X/GEN/008-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '86f56864-0626-4dfd-bab3-6165d01e3cb4',
    "id_buku": '18bb426a-55ca-4490-8d35-45e5d59ac928',
    "kode_eksemplar": "SMAN5/2022/X/GEN/008-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '86a265d6-ae3f-42fe-b0e9-709326f83395',
    "id_buku": '18bb426a-55ca-4490-8d35-45e5d59ac928',
    "kode_eksemplar": "SMAN5/2022/X/GEN/008-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '6a17c316-d0f8-480a-8555-0e42d0f0bba3',
    "id_buku": '18bb426a-55ca-4490-8d35-45e5d59ac928',
    "kode_eksemplar": "SMAN5/2022/X/GEN/008-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'b8457b59-c32a-406e-806b-b249c6b01520',
    "id_buku": '5767280b-9863-43d4-a2a4-c97031d654a1',
    "kode_eksemplar": "SMAN5/2023/X/PKN/009-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '1a9b18d2-4a1d-4710-9171-f82ac1e74c80',
    "id_buku": '5767280b-9863-43d4-a2a4-c97031d654a1',
    "kode_eksemplar": "SMAN5/2023/X/PKN/009-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '7ed046a1-7684-4f84-bdbc-07d73d6a4e60',
    "id_buku": '5767280b-9863-43d4-a2a4-c97031d654a1',
    "kode_eksemplar": "SMAN5/2023/X/PKN/009-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '13edb62d-d6e1-4f07-a973-a7f48fbf349d',
    "id_buku": '5767280b-9863-43d4-a2a4-c97031d654a1',
    "kode_eksemplar": "SMAN5/2023/X/PKN/009-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '44c9996a-a0d7-4efe-b883-fb874059e7a6',
    "id_buku": 'b98cc443-5ddf-4528-854b-e86d36b9ef6b',
    "kode_eksemplar": "SMAN5/2024/X/INF/010-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'b6959b83-9559-4514-b8f2-6edab0034133',
    "id_buku": 'b98cc443-5ddf-4528-854b-e86d36b9ef6b',
    "kode_eksemplar": "SMAN5/2024/X/INF/010-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '5f9a43e6-d1e5-4afa-b9fa-eff835f4b592',
    "id_buku": 'b98cc443-5ddf-4528-854b-e86d36b9ef6b',
    "kode_eksemplar": "SMAN5/2024/X/INF/010-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '97172d65-48f6-4537-93ac-3210fd8728e8',
    "id_buku": 'b98cc443-5ddf-4528-854b-e86d36b9ef6b',
    "kode_eksemplar": "SMAN5/2024/X/INF/010-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd13cfb9f-2ad4-46fe-a346-e23dd17b6c43',
    "id_buku": '76a51caf-2b0f-48e1-a177-c6f273f9d0a0',
    "kode_eksemplar": "SMAN5/2023/X/SOS/011-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'df3def56-fa76-4697-9af2-3fbf386a8842',
    "id_buku": '76a51caf-2b0f-48e1-a177-c6f273f9d0a0',
    "kode_eksemplar": "SMAN5/2023/X/SOS/011-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '0175943b-6122-476c-b89d-4b786c918156',
    "id_buku": '76a51caf-2b0f-48e1-a177-c6f273f9d0a0',
    "kode_eksemplar": "SMAN5/2023/X/SOS/011-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'f372413c-28e0-4c2c-9b17-1be78e29d2f7',
    "id_buku": '76a51caf-2b0f-48e1-a177-c6f273f9d0a0',
    "kode_eksemplar": "SMAN5/2023/X/SOS/011-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '6713afaf-3bb0-41d4-80d6-6849b10e13fb',
    "id_buku": '5ab2a0fd-70e6-49ee-aaaa-d5f55f38f178',
    "kode_eksemplar": "SMAN5/2023/X/GEO/012-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '60387c25-2a01-4704-a299-b75829735e76',
    "id_buku": '5ab2a0fd-70e6-49ee-aaaa-d5f55f38f178',
    "kode_eksemplar": "SMAN5/2023/X/GEO/012-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '66210892-8b9d-4665-9485-1dedff7bf594',
    "id_buku": '5ab2a0fd-70e6-49ee-aaaa-d5f55f38f178',
    "kode_eksemplar": "SMAN5/2023/X/GEO/012-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '077f578e-4213-4790-be3d-f0374241ab55',
    "id_buku": '5ab2a0fd-70e6-49ee-aaaa-d5f55f38f178',
    "kode_eksemplar": "SMAN5/2023/X/GEO/012-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '810f539f-9c8c-43ec-b634-a8147b5c9d34',
    "id_buku": '83878eba-8e3a-4879-9cb2-caee3f0a9880',
    "kode_eksemplar": "SMAN5/2022/X/SBD/013-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '479f6078-19e0-4ceb-915c-2ca1b394455c',
    "id_buku": '83878eba-8e3a-4879-9cb2-caee3f0a9880',
    "kode_eksemplar": "SMAN5/2022/X/SBD/013-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '3b0a8826-cfce-4a08-a137-44cb91a47340',
    "id_buku": '83878eba-8e3a-4879-9cb2-caee3f0a9880',
    "kode_eksemplar": "SMAN5/2022/X/SBD/013-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4b604121-9f3b-474f-b887-178ce2ebfc6e',
    "id_buku": '83878eba-8e3a-4879-9cb2-caee3f0a9880',
    "kode_eksemplar": "SMAN5/2022/X/SBD/013-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'ca6e7c54-5be1-4a22-97eb-9406157ebd61',
    "id_buku": '0721f536-3738-4531-a997-c9397eb0a397',
    "kode_eksemplar": "SMAN5/2021/X/GEN/014-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd13da102-44e2-4b30-82a6-321ecc73a0bc',
    "id_buku": '0721f536-3738-4531-a997-c9397eb0a397',
    "kode_eksemplar": "SMAN5/2021/X/GEN/014-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd1d39fbb-ede0-4702-b3ea-394cde42a5be',
    "id_buku": '0721f536-3738-4531-a997-c9397eb0a397',
    "kode_eksemplar": "SMAN5/2021/X/GEN/014-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '342fdc49-c078-4f96-9f9a-810a64b5126c',
    "id_buku": '0721f536-3738-4531-a997-c9397eb0a397',
    "kode_eksemplar": "SMAN5/2021/X/GEN/014-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '15261792-1d91-4434-a610-95142261b455',
    "id_buku": 'a7a83331-fbe9-4fc3-8b31-8622fdf09f63',
    "kode_eksemplar": "SMAN5/2021/X/GEN/015-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'a2abf8ed-ea7f-4adb-8152-f1f379640777',
    "id_buku": 'a7a83331-fbe9-4fc3-8b31-8622fdf09f63',
    "kode_eksemplar": "SMAN5/2021/X/GEN/015-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '83baabd3-2cab-495e-a6fd-672338d8d8da',
    "id_buku": 'a7a83331-fbe9-4fc3-8b31-8622fdf09f63',
    "kode_eksemplar": "SMAN5/2021/X/GEN/015-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '932d107b-9f9b-44f5-b757-5af9b6e09d11',
    "id_buku": 'a7a83331-fbe9-4fc3-8b31-8622fdf09f63',
    "kode_eksemplar": "SMAN5/2021/X/GEN/015-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd1fa4f18-1e2b-41ef-8bde-4dcb19aaaf72',
    "id_buku": '6d3b4cbc-4f08-4f11-b633-21e123749a27',
    "kode_eksemplar": "SMAN5/2023/X/INF/016-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '5539c5b2-efd8-4b2e-a169-9e307675bdcf',
    "id_buku": '6d3b4cbc-4f08-4f11-b633-21e123749a27',
    "kode_eksemplar": "SMAN5/2023/X/INF/016-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'a1b72851-07aa-438a-9778-1c458ac35308',
    "id_buku": '6d3b4cbc-4f08-4f11-b633-21e123749a27',
    "kode_eksemplar": "SMAN5/2023/X/INF/016-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '414e31d3-7534-4643-aff1-2f2e007733e4',
    "id_buku": '6d3b4cbc-4f08-4f11-b633-21e123749a27',
    "kode_eksemplar": "SMAN5/2023/X/INF/016-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4d0bda8c-ef3a-4128-891a-371062c13aa7',
    "id_buku": '4c2ecc92-714c-452a-b5df-8c148c8c8834',
    "kode_eksemplar": "SMAN5/2022/XII/INF/017-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '38620bcf-f9a6-4d60-baf7-4652bcaf90ac',
    "id_buku": '4c2ecc92-714c-452a-b5df-8c148c8c8834',
    "kode_eksemplar": "SMAN5/2022/XII/INF/017-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '17fceb54-03d4-4a0f-a3c6-96145fc1ec28',
    "id_buku": '4c2ecc92-714c-452a-b5df-8c148c8c8834',
    "kode_eksemplar": "SMAN5/2022/XII/INF/017-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e1f5ca20-00ab-44d1-8a6c-8cb8cf978ce2',
    "id_buku": '4c2ecc92-714c-452a-b5df-8c148c8c8834',
    "kode_eksemplar": "SMAN5/2022/XII/INF/017-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e0b82e63-fff9-48d3-8a50-d10f917cda6f',
    "id_buku": '47afbb4b-46e1-4ae3-911d-cddd179ecfc8',
    "kode_eksemplar": "SMAN5/2023/XI/SEJ/018-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '32f944e2-86a6-4f81-8cfa-d282e6f0b632',
    "id_buku": '47afbb4b-46e1-4ae3-911d-cddd179ecfc8',
    "kode_eksemplar": "SMAN5/2023/XI/SEJ/018-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '35db9189-63a7-44aa-a98a-e883daf2792f',
    "id_buku": '47afbb4b-46e1-4ae3-911d-cddd179ecfc8',
    "kode_eksemplar": "SMAN5/2023/XI/SEJ/018-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd52c9633-0cba-4eb3-a474-2eb30c0ae052',
    "id_buku": '47afbb4b-46e1-4ae3-911d-cddd179ecfc8',
    "kode_eksemplar": "SMAN5/2023/XI/SEJ/018-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '02314a98-7d8c-46b1-85bb-977921f66ce9',
    "id_buku": 'def3ee2f-00f4-492a-b8c7-53a290d24ad6',
    "kode_eksemplar": "SMAN5/2024/XI/KIM/019-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '628daa0b-9502-43f8-aade-7195753f1e91',
    "id_buku": 'def3ee2f-00f4-492a-b8c7-53a290d24ad6',
    "kode_eksemplar": "SMAN5/2024/XI/KIM/019-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'c5d87300-72db-4e2c-a6ef-088d8ffb9328',
    "id_buku": 'def3ee2f-00f4-492a-b8c7-53a290d24ad6',
    "kode_eksemplar": "SMAN5/2024/XI/KIM/019-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '29668afa-671c-4c74-bf05-625d17a4a709',
    "id_buku": 'def3ee2f-00f4-492a-b8c7-53a290d24ad6',
    "kode_eksemplar": "SMAN5/2024/XI/KIM/019-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '2bbbe4b8-fe8b-4176-8fdc-8f8e5cdebfeb',
    "id_buku": '59b9b343-96ca-4965-b2e8-92737798286a',
    "kode_eksemplar": "SMAN5/2024/XI/SEJ/020-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '7cc490f1-6a49-49ef-8a0d-7515b5836d84',
    "id_buku": '59b9b343-96ca-4965-b2e8-92737798286a',
    "kode_eksemplar": "SMAN5/2024/XI/SEJ/020-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'ffca00e1-6a64-42a7-89d9-42c6d26fb908',
    "id_buku": '59b9b343-96ca-4965-b2e8-92737798286a',
    "kode_eksemplar": "SMAN5/2024/XI/SEJ/020-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '5f398588-e4d7-42dc-a3e1-ffd5f65f5b28',
    "id_buku": '59b9b343-96ca-4965-b2e8-92737798286a',
    "kode_eksemplar": "SMAN5/2024/XI/SEJ/020-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '8acf6418-8338-4510-a36c-536439638d02',
    "id_buku": 'e6a395b1-af05-4771-92fe-fef6df32e1c4',
    "kode_eksemplar": "SMAN5/2023/XI/SOS/021-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '0589f9e7-051b-44fc-95eb-19f134ae3a75',
    "id_buku": 'e6a395b1-af05-4771-92fe-fef6df32e1c4',
    "kode_eksemplar": "SMAN5/2023/XI/SOS/021-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '7e28244a-9fdb-449e-9439-aaecf5ab0682',
    "id_buku": 'e6a395b1-af05-4771-92fe-fef6df32e1c4',
    "kode_eksemplar": "SMAN5/2023/XI/SOS/021-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'ab6b8271-8403-4156-b1ec-c1036d85e8df',
    "id_buku": 'e6a395b1-af05-4771-92fe-fef6df32e1c4',
    "kode_eksemplar": "SMAN5/2023/XI/SOS/021-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '8f14785b-a370-43ee-977b-955563a4ccdd',
    "id_buku": '86468013-d412-407f-8a17-26000ef51461',
    "kode_eksemplar": "SMAN5/2023/XI/SBD/022-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e8f10264-5b0b-482d-bb00-b786543d4c90',
    "id_buku": '86468013-d412-407f-8a17-26000ef51461',
    "kode_eksemplar": "SMAN5/2023/XI/SBD/022-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '9846971e-9bea-4bb8-b04b-1825a9906071',
    "id_buku": '86468013-d412-407f-8a17-26000ef51461',
    "kode_eksemplar": "SMAN5/2023/XI/SBD/022-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '3fcf44ef-595f-4469-a87b-417d0a1dea49',
    "id_buku": '86468013-d412-407f-8a17-26000ef51461',
    "kode_eksemplar": "SMAN5/2023/XI/SBD/022-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '27ffb758-2640-4c84-93b7-db9457f82195',
    "id_buku": '82acd2ba-fe50-4c3b-bdbe-256439d2039b',
    "kode_eksemplar": "SMAN5/2024/XI/MAT/023-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '2c66f2d6-0d7b-4766-920a-b13f648bb703',
    "id_buku": '82acd2ba-fe50-4c3b-bdbe-256439d2039b',
    "kode_eksemplar": "SMAN5/2024/XI/MAT/023-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'c2a00f65-9ba6-4920-adaa-bebbdb352e34',
    "id_buku": '82acd2ba-fe50-4c3b-bdbe-256439d2039b',
    "kode_eksemplar": "SMAN5/2024/XI/MAT/023-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'bdcf169c-cf84-4228-b7b7-d4995e4ea0c2',
    "id_buku": '82acd2ba-fe50-4c3b-bdbe-256439d2039b',
    "kode_eksemplar": "SMAN5/2024/XI/MAT/023-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4d9261f5-6c11-48bc-9c48-337b7ae48c4c',
    "id_buku": 'fb0e16bd-2263-4928-a254-d6b4c9981100',
    "kode_eksemplar": "SMAN5/2024/XI/ING/024-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e04bed57-8988-4c27-b4b6-22ed4df1ab93',
    "id_buku": 'fb0e16bd-2263-4928-a254-d6b4c9981100',
    "kode_eksemplar": "SMAN5/2024/XI/ING/024-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'bb9cd6b1-a9e2-4a71-b54d-1601cc30a0d4',
    "id_buku": 'fb0e16bd-2263-4928-a254-d6b4c9981100',
    "kode_eksemplar": "SMAN5/2024/XI/ING/024-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4e03a9f7-3ff6-4c12-88df-298bef248393',
    "id_buku": 'fb0e16bd-2263-4928-a254-d6b4c9981100',
    "kode_eksemplar": "SMAN5/2024/XI/ING/024-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '74d9d81d-2875-4014-b320-c773c8e39637',
    "id_buku": '81b9fa58-29c2-47dc-ab8c-2514021a362e',
    "kode_eksemplar": "SMAN5/2024/XI/GEO/025-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '551fdfcf-23bc-49f4-8187-4ae52d61a879',
    "id_buku": '81b9fa58-29c2-47dc-ab8c-2514021a362e',
    "kode_eksemplar": "SMAN5/2024/XI/GEO/025-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '2decc74a-fa5d-4198-8e65-d1d1322fd7d5',
    "id_buku": '81b9fa58-29c2-47dc-ab8c-2514021a362e',
    "kode_eksemplar": "SMAN5/2024/XI/GEO/025-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4fe8dff6-0be5-4de4-b5fa-1507946ed589',
    "id_buku": '81b9fa58-29c2-47dc-ab8c-2514021a362e',
    "kode_eksemplar": "SMAN5/2024/XI/GEO/025-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'db6cfb2a-3832-4645-82dd-9c8db0262e07',
    "id_buku": '7fdd70f0-3bc7-4ac5-9f1b-d5f7a1dd0526',
    "kode_eksemplar": "SMAN5/2021/XI/PAK/026-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4f59748f-fc62-42bb-88db-ee8daf048e43',
    "id_buku": '7fdd70f0-3bc7-4ac5-9f1b-d5f7a1dd0526',
    "kode_eksemplar": "SMAN5/2021/XI/PAK/026-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'bb0923be-7bcb-4991-a594-fd5b35c2e057',
    "id_buku": '7fdd70f0-3bc7-4ac5-9f1b-d5f7a1dd0526',
    "kode_eksemplar": "SMAN5/2021/XI/PAK/026-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '53f47c42-5acd-48b2-91f8-a1828e24115c',
    "id_buku": '7fdd70f0-3bc7-4ac5-9f1b-d5f7a1dd0526',
    "kode_eksemplar": "SMAN5/2021/XI/PAK/026-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '91aa3a77-6ba6-4ebc-8ada-7c531818abc7',
    "id_buku": '905a65fb-b171-4a76-8107-712e6ebaa3a9',
    "kode_eksemplar": "SMAN5/2023/XI/EKO/027-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '259961af-1ccb-4c1d-9372-09b80a8c969b',
    "id_buku": '905a65fb-b171-4a76-8107-712e6ebaa3a9',
    "kode_eksemplar": "SMAN5/2023/XI/EKO/027-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd2abd5d6-72a8-40e0-a403-8c6dd83f908b',
    "id_buku": '905a65fb-b171-4a76-8107-712e6ebaa3a9',
    "kode_eksemplar": "SMAN5/2023/XI/EKO/027-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e0cadff4-d4cf-4647-bb51-28ad9553488d',
    "id_buku": '905a65fb-b171-4a76-8107-712e6ebaa3a9',
    "kode_eksemplar": "SMAN5/2023/XI/EKO/027-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'de81471d-f253-4038-9686-50199a5b2ffd',
    "id_buku": '5edef00c-02e0-402b-93ec-e4daef88a0b0',
    "kode_eksemplar": "SMAN5/2021/XI/SEJ/028-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'bf496808-5307-4f39-b252-b3e646ae95d0',
    "id_buku": '5edef00c-02e0-402b-93ec-e4daef88a0b0',
    "kode_eksemplar": "SMAN5/2021/XI/SEJ/028-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4221905a-327e-4c79-bc5f-a342f5889d89',
    "id_buku": '5edef00c-02e0-402b-93ec-e4daef88a0b0',
    "kode_eksemplar": "SMAN5/2021/XI/SEJ/028-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '0643e973-fd6d-48f0-9a72-c029816368dc',
    "id_buku": '5edef00c-02e0-402b-93ec-e4daef88a0b0',
    "kode_eksemplar": "SMAN5/2021/XI/SEJ/028-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '09d97b46-d693-44da-b1d2-1527c24f5233',
    "id_buku": '62d7393a-ee1e-4012-a43c-aac46037e72e',
    "kode_eksemplar": "SMAN5/2021/XI/IND/029-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'dadc9b08-40de-46cb-af37-ff1aa5c876c4',
    "id_buku": '62d7393a-ee1e-4012-a43c-aac46037e72e',
    "kode_eksemplar": "SMAN5/2021/XI/IND/029-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'bf1ddcc8-dcc1-45a1-803a-986105245759',
    "id_buku": '62d7393a-ee1e-4012-a43c-aac46037e72e',
    "kode_eksemplar": "SMAN5/2021/XI/IND/029-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '2495331a-7eba-404f-a8bb-853efafed62a',
    "id_buku": '62d7393a-ee1e-4012-a43c-aac46037e72e',
    "kode_eksemplar": "SMAN5/2021/XI/IND/029-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd2c49764-c954-4ef6-90cf-dcb004db5515',
    "id_buku": '397907b1-939d-48ea-8341-0167bce1db92',
    "kode_eksemplar": "SMAN5/2017/XI/ING/030-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '7cc97c7f-1fc5-4a3a-a2f2-9d455461e218',
    "id_buku": '397907b1-939d-48ea-8341-0167bce1db92',
    "kode_eksemplar": "SMAN5/2017/XI/ING/030-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'ea26a006-9806-4be4-9b37-38ad24803ba5',
    "id_buku": '397907b1-939d-48ea-8341-0167bce1db92',
    "kode_eksemplar": "SMAN5/2017/XI/ING/030-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'bc6531f5-0375-4084-80ef-d21de29fb5e0',
    "id_buku": '397907b1-939d-48ea-8341-0167bce1db92',
    "kode_eksemplar": "SMAN5/2017/XI/ING/030-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'bfc06365-78cc-4a13-8e29-8bb68f7310a9',
    "id_buku": 'a44ce728-4fd6-43bf-8540-a2fea74a3b28',
    "kode_eksemplar": "SMAN5/2021/XI/ING/031-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'fe7e3bbc-3385-4528-be26-46ad2f797049',
    "id_buku": 'a44ce728-4fd6-43bf-8540-a2fea74a3b28',
    "kode_eksemplar": "SMAN5/2021/XI/ING/031-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'a8a12ee4-d98c-4685-9db8-b95b4141e70e',
    "id_buku": 'a44ce728-4fd6-43bf-8540-a2fea74a3b28',
    "kode_eksemplar": "SMAN5/2021/XI/ING/031-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '04a03f2b-9268-449b-b5f7-67c44e18b7a3',
    "id_buku": 'a44ce728-4fd6-43bf-8540-a2fea74a3b28',
    "kode_eksemplar": "SMAN5/2021/XI/ING/031-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '9b4d5d3b-cfd9-4ba5-a1e8-0fdee78e7656',
    "id_buku": '7ebff364-8416-4dd9-ac2b-757735b54f62',
    "kode_eksemplar": "SMAN5/2024/XII/SBD/032-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'edc3e0c5-2ec0-4345-989c-97b0e1da74f6',
    "id_buku": '7ebff364-8416-4dd9-ac2b-757735b54f62',
    "kode_eksemplar": "SMAN5/2024/XII/SBD/032-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '9acb3c87-f7d9-4e30-82df-7df14ab21c88',
    "id_buku": '7ebff364-8416-4dd9-ac2b-757735b54f62',
    "kode_eksemplar": "SMAN5/2024/XII/SBD/032-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e27a4bf3-f10d-484d-b427-26f6a245fd41',
    "id_buku": '7ebff364-8416-4dd9-ac2b-757735b54f62',
    "kode_eksemplar": "SMAN5/2024/XII/SBD/032-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '8c5f233b-eb77-44e8-a4ea-76c5d02a4fd6',
    "id_buku": 'b31f1ad3-76b9-4705-a769-aa2786ad1951',
    "kode_eksemplar": "SMAN5/2024/XII/GEO/033-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '320655e6-fc2b-494f-ad88-750f0e141121',
    "id_buku": 'b31f1ad3-76b9-4705-a769-aa2786ad1951',
    "kode_eksemplar": "SMAN5/2024/XII/GEO/033-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'fbc07f51-f91b-4ba5-8839-b7181407cf83',
    "id_buku": 'b31f1ad3-76b9-4705-a769-aa2786ad1951',
    "kode_eksemplar": "SMAN5/2024/XII/GEO/033-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '59a55133-c035-4909-8b02-79d891fdf7b9',
    "id_buku": 'b31f1ad3-76b9-4705-a769-aa2786ad1951',
    "kode_eksemplar": "SMAN5/2024/XII/GEO/033-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4ad011c4-c011-4634-95a4-b46793df9e3f',
    "id_buku": '3b41c98c-5171-4eec-b9e0-1748c8ec2a65',
    "kode_eksemplar": "SMAN5/2024/XII/SBD/034-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4de294c6-1671-4490-90bc-912ac8e05443',
    "id_buku": '3b41c98c-5171-4eec-b9e0-1748c8ec2a65',
    "kode_eksemplar": "SMAN5/2024/XII/SBD/034-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '42d496bf-8cd7-4cc0-9327-b879b829ee9b',
    "id_buku": '3b41c98c-5171-4eec-b9e0-1748c8ec2a65',
    "kode_eksemplar": "SMAN5/2024/XII/SBD/034-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'f18536a5-e3f8-4312-acc8-e8bd062418db',
    "id_buku": '3b41c98c-5171-4eec-b9e0-1748c8ec2a65',
    "kode_eksemplar": "SMAN5/2024/XII/SBD/034-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '7629e766-50cf-4830-8259-03af23add8ec',
    "id_buku": '36153608-acfc-4f70-a798-29622f3d7259',
    "kode_eksemplar": "SMAN5/2024/XII/IND/035-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e77f996a-0229-441b-b94e-92c315074570',
    "id_buku": '36153608-acfc-4f70-a798-29622f3d7259',
    "kode_eksemplar": "SMAN5/2024/XII/IND/035-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'f48bc2db-335f-401e-8c1d-a6a0f900d789',
    "id_buku": '36153608-acfc-4f70-a798-29622f3d7259',
    "kode_eksemplar": "SMAN5/2024/XII/IND/035-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '0a4a98b6-e4d2-4ec9-b5ea-3c09d76edc3c',
    "id_buku": '36153608-acfc-4f70-a798-29622f3d7259',
    "kode_eksemplar": "SMAN5/2024/XII/IND/035-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '6c221bca-a363-447c-8041-315f6c91cedd',
    "id_buku": 'a132b772-103b-49e1-8e0a-6e8765635f09',
    "kode_eksemplar": "SMAN5/2024/XII/PAI/036-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd9545768-7e3e-4317-8866-1e41000a7898',
    "id_buku": 'a132b772-103b-49e1-8e0a-6e8765635f09',
    "kode_eksemplar": "SMAN5/2024/XII/PAI/036-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'fa3f6a0e-6c74-45fa-9b8a-edc5b1610301',
    "id_buku": 'a132b772-103b-49e1-8e0a-6e8765635f09',
    "kode_eksemplar": "SMAN5/2024/XII/PAI/036-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '78507067-5d83-4dff-8d64-2353a46f4910',
    "id_buku": 'a132b772-103b-49e1-8e0a-6e8765635f09',
    "kode_eksemplar": "SMAN5/2024/XII/PAI/036-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '5373642c-2c7c-42de-8a50-511a8b03a683',
    "id_buku": '70b0c1df-619b-4b04-a5dc-1833b45cccb3',
    "kode_eksemplar": "SMAN5/2024/XII/MAT/037-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '712f0c75-84b8-43f6-b330-8ffe29c1c344',
    "id_buku": '70b0c1df-619b-4b04-a5dc-1833b45cccb3',
    "kode_eksemplar": "SMAN5/2024/XII/MAT/037-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e609e963-071e-4de9-bd10-829d67882697',
    "id_buku": '70b0c1df-619b-4b04-a5dc-1833b45cccb3',
    "kode_eksemplar": "SMAN5/2024/XII/MAT/037-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'a2196cb3-66f4-4122-abb3-73f2b1cdbda2',
    "id_buku": '70b0c1df-619b-4b04-a5dc-1833b45cccb3',
    "kode_eksemplar": "SMAN5/2024/XII/MAT/037-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'bb75bda2-f7d6-48e4-807b-1a6d08c5fcc5',
    "id_buku": 'c0edbe80-f2e0-4c39-a6e6-a40ac4ca4c39',
    "kode_eksemplar": "SMAN5/2024/XII/FIS/038-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '1050b06e-ad04-4c1f-8da8-56129e29fbe8',
    "id_buku": 'c0edbe80-f2e0-4c39-a6e6-a40ac4ca4c39',
    "kode_eksemplar": "SMAN5/2024/XII/FIS/038-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'cc01c93d-9194-420b-aeb1-60243b25fa1b',
    "id_buku": 'c0edbe80-f2e0-4c39-a6e6-a40ac4ca4c39',
    "kode_eksemplar": "SMAN5/2024/XII/FIS/038-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '89b92c6a-21fc-4f54-8068-dfc8aedec429',
    "id_buku": 'c0edbe80-f2e0-4c39-a6e6-a40ac4ca4c39',
    "kode_eksemplar": "SMAN5/2024/XII/FIS/038-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '5b2a0296-8dd3-4e66-9f59-e1ab51007127',
    "id_buku": '0dfae94e-7ebd-4470-b6c3-69bbebeac6e0',
    "kode_eksemplar": "SMAN5/2022/XII/GEO/039-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '48c5fb5a-e526-464c-ab30-f83e259ba1aa',
    "id_buku": '0dfae94e-7ebd-4470-b6c3-69bbebeac6e0',
    "kode_eksemplar": "SMAN5/2022/XII/GEO/039-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'fff4fd27-90fe-4339-847c-b4a4ca305c77',
    "id_buku": '0dfae94e-7ebd-4470-b6c3-69bbebeac6e0',
    "kode_eksemplar": "SMAN5/2022/XII/GEO/039-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'c696f456-d042-4979-8d3f-d663b0da3d07',
    "id_buku": '0dfae94e-7ebd-4470-b6c3-69bbebeac6e0',
    "kode_eksemplar": "SMAN5/2022/XII/GEO/039-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '28ef74b2-69bc-41a1-a96d-21b6f994adfb',
    "id_buku": '1051326c-54d4-4147-b760-3fae29334efe',
    "kode_eksemplar": "SMAN5/2018/XII/SBD/040-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'ee7c3950-56b7-4222-8638-b3c0d9ad9e3a',
    "id_buku": '1051326c-54d4-4147-b760-3fae29334efe',
    "kode_eksemplar": "SMAN5/2018/XII/SBD/040-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '7f627cbc-e771-4cbb-9ceb-6006a385036e',
    "id_buku": '1051326c-54d4-4147-b760-3fae29334efe',
    "kode_eksemplar": "SMAN5/2018/XII/SBD/040-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '39cb1cd3-df0e-44da-b094-618385be7093',
    "id_buku": '1051326c-54d4-4147-b760-3fae29334efe',
    "kode_eksemplar": "SMAN5/2018/XII/SBD/040-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4f765161-2af7-4669-8386-017ba3b2ecb9',
    "id_buku": '8f3fa26b-e946-4137-a75f-4de037e88dd7',
    "kode_eksemplar": "SMAN5/2024/XII/KIM/041-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd09fe8b7-6a57-423f-9835-683c6f0f6ee6',
    "id_buku": '8f3fa26b-e946-4137-a75f-4de037e88dd7',
    "kode_eksemplar": "SMAN5/2024/XII/KIM/041-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'b14ba082-f0e5-490d-a9f0-fee4e06ace76',
    "id_buku": '8f3fa26b-e946-4137-a75f-4de037e88dd7',
    "kode_eksemplar": "SMAN5/2024/XII/KIM/041-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '5df44606-f031-4d32-a04b-2053fba93fe5',
    "id_buku": '8f3fa26b-e946-4137-a75f-4de037e88dd7',
    "kode_eksemplar": "SMAN5/2024/XII/KIM/041-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'caf906a8-b726-4888-be62-c24dcfe5cea2',
    "id_buku": '19b2272d-707b-4068-ad13-b1f7812a4aa7',
    "kode_eksemplar": "SMAN5/2024/XII/EKO/042-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e1c3b8ac-a144-4068-a92e-53014eaa48e0',
    "id_buku": '19b2272d-707b-4068-ad13-b1f7812a4aa7',
    "kode_eksemplar": "SMAN5/2024/XII/EKO/042-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '3c301bbe-fbe0-4904-a5c4-1bb731313918',
    "id_buku": '19b2272d-707b-4068-ad13-b1f7812a4aa7',
    "kode_eksemplar": "SMAN5/2024/XII/EKO/042-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '9c68dcc7-5a90-4d52-8056-951aa90f07eb',
    "id_buku": '19b2272d-707b-4068-ad13-b1f7812a4aa7',
    "kode_eksemplar": "SMAN5/2024/XII/EKO/042-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '630e5c45-5693-4160-b0ee-3ad208347e98',
    "id_buku": 'ab05c2c6-2442-40ed-8f34-4fdd1624382d',
    "kode_eksemplar": "SMAN5/2024/XII/SEJ/043-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'deaecf71-421a-4f6d-8d48-8f64977cc6ba',
    "id_buku": 'ab05c2c6-2442-40ed-8f34-4fdd1624382d',
    "kode_eksemplar": "SMAN5/2024/XII/SEJ/043-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '3b9a3fdc-7155-45d0-81c5-811cb2661d34',
    "id_buku": 'ab05c2c6-2442-40ed-8f34-4fdd1624382d',
    "kode_eksemplar": "SMAN5/2024/XII/SEJ/043-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '684be1c7-f4ba-4b07-aecc-1dce806b6b51',
    "id_buku": 'ab05c2c6-2442-40ed-8f34-4fdd1624382d',
    "kode_eksemplar": "SMAN5/2024/XII/SEJ/043-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '07cabc28-5658-4d4f-b582-833a83a55885',
    "id_buku": '5776601e-ea1c-4103-9f46-eb14b8b6ebe8',
    "kode_eksemplar": "SMAN5/2022/XII/IND/044-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '71fa81e5-37d5-4c50-9a07-c6ef82479d45',
    "id_buku": '5776601e-ea1c-4103-9f46-eb14b8b6ebe8',
    "kode_eksemplar": "SMAN5/2022/XII/IND/044-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '2f6412a5-36fe-4ed5-967e-df2a325a1a93',
    "id_buku": '5776601e-ea1c-4103-9f46-eb14b8b6ebe8',
    "kode_eksemplar": "SMAN5/2022/XII/IND/044-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '195c525a-952d-49fa-8996-6897579fdbfa',
    "id_buku": '5776601e-ea1c-4103-9f46-eb14b8b6ebe8',
    "kode_eksemplar": "SMAN5/2022/XII/IND/044-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'f0c2c5df-21aa-4b0f-96c1-78003531bebf',
    "id_buku": '1922dbd4-d4cb-4a49-a97c-f724929757b8',
    "kode_eksemplar": "SMAN5/2024/XII/PJK/045-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '24cae3cc-16ed-425d-9d4f-9a17e8b85f9c',
    "id_buku": '1922dbd4-d4cb-4a49-a97c-f724929757b8',
    "kode_eksemplar": "SMAN5/2024/XII/PJK/045-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '8aac280f-d4f9-4010-8f96-8aafd2fa58a3',
    "id_buku": '1922dbd4-d4cb-4a49-a97c-f724929757b8',
    "kode_eksemplar": "SMAN5/2024/XII/PJK/045-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4085180e-f318-465f-927c-2a42f3e55007',
    "id_buku": '1922dbd4-d4cb-4a49-a97c-f724929757b8',
    "kode_eksemplar": "SMAN5/2024/XII/PJK/045-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '36cef562-04af-4d5c-add8-e6b415cc3ca9',
    "id_buku": 'ea79c4ad-d14c-4f39-a908-75ce00302377',
    "kode_eksemplar": "SMAN5/2024/XII/BIO/046-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'f2f41c4f-d84f-431a-8ca4-ef0245d80014',
    "id_buku": 'ea79c4ad-d14c-4f39-a908-75ce00302377',
    "kode_eksemplar": "SMAN5/2024/XII/BIO/046-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '768534c6-c353-4b4f-901d-10e597528781',
    "id_buku": 'ea79c4ad-d14c-4f39-a908-75ce00302377',
    "kode_eksemplar": "SMAN5/2024/XII/BIO/046-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '420b92d0-9c2d-4a9a-9c55-67f813f6070c',
    "id_buku": 'ea79c4ad-d14c-4f39-a908-75ce00302377',
    "kode_eksemplar": "SMAN5/2024/XII/BIO/046-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '37ea48e9-77a4-47a8-9668-a5144e909863',
    "id_buku": 'db63927c-ee51-47f1-b636-8bf75766c830',
    "kode_eksemplar": "SMAN5/2024/XII/SOS/047-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '6d47b492-d04b-4b21-b711-a8d11d481566',
    "id_buku": 'db63927c-ee51-47f1-b636-8bf75766c830',
    "kode_eksemplar": "SMAN5/2024/XII/SOS/047-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '52d76bb2-963d-4e1f-a37a-fbdcf902356c',
    "id_buku": 'db63927c-ee51-47f1-b636-8bf75766c830',
    "kode_eksemplar": "SMAN5/2024/XII/SOS/047-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'f004b0e0-a2bb-4587-bb0c-5044825dd5f1',
    "id_buku": 'db63927c-ee51-47f1-b636-8bf75766c830',
    "kode_eksemplar": "SMAN5/2024/XII/SOS/047-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e6f31f89-ff89-4b31-83f5-0eeba7ada0ed',
    "id_buku": '0e67ac42-2b38-430b-a1a6-54165a24fbe3',
    "kode_eksemplar": "SMAN5/2022/XII/PKN/048-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'a55b728d-f9de-4c99-9ba2-c7566aa5eaa7',
    "id_buku": '0e67ac42-2b38-430b-a1a6-54165a24fbe3',
    "kode_eksemplar": "SMAN5/2022/XII/PKN/048-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '7e22b82d-aaaf-4c7d-aa38-7370420cbc8a',
    "id_buku": '0e67ac42-2b38-430b-a1a6-54165a24fbe3',
    "kode_eksemplar": "SMAN5/2022/XII/PKN/048-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '3747f18c-5f8b-4a90-861d-28a1af125996',
    "id_buku": '0e67ac42-2b38-430b-a1a6-54165a24fbe3',
    "kode_eksemplar": "SMAN5/2022/XII/PKN/048-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '03770ace-6498-48ce-8d95-7d1582dd9098',
    "id_buku": '43959f28-94f6-4e13-aecd-e13631355152',
    "kode_eksemplar": "SMAN5/2024/XII/SBD/049-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '2ce56008-34cf-4ef9-8818-d9ab0265de19',
    "id_buku": '43959f28-94f6-4e13-aecd-e13631355152',
    "kode_eksemplar": "SMAN5/2024/XII/SBD/049-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '44fac3f9-7d32-4aa3-b527-15ad1e0c0ae0',
    "id_buku": '43959f28-94f6-4e13-aecd-e13631355152',
    "kode_eksemplar": "SMAN5/2024/XII/SBD/049-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'c186b80e-80d7-41b0-9350-c027926fb067',
    "id_buku": '43959f28-94f6-4e13-aecd-e13631355152',
    "kode_eksemplar": "SMAN5/2024/XII/SBD/049-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '56707074-be48-49fe-9a3c-11b9f5f2e448',
    "id_buku": 'bb5d4daf-47f6-4201-acd3-a200a195a153',
    "kode_eksemplar": "SMAN5/2024/XII/PAI/050-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '9f610b04-5987-4e36-a78c-74291a32de6b',
    "id_buku": 'bb5d4daf-47f6-4201-acd3-a200a195a153',
    "kode_eksemplar": "SMAN5/2024/XII/PAI/050-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'eb6ebf40-1c69-4046-9c3a-0b4c4834a575',
    "id_buku": 'bb5d4daf-47f6-4201-acd3-a200a195a153',
    "kode_eksemplar": "SMAN5/2024/XII/PAI/050-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '46f243e0-7db6-460b-a6d9-bbf30ff8805a',
    "id_buku": 'bb5d4daf-47f6-4201-acd3-a200a195a153',
    "kode_eksemplar": "SMAN5/2024/XII/PAI/050-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'dec61a5f-48b4-40be-a6de-635c746277eb',
    "id_buku": '77941ea2-66f2-4e68-830c-54a3ebc1c130',
    "kode_eksemplar": "SMAN5/2024/XII/FIS/051-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'b6f7b3f3-b23b-4c65-b335-effb133a30ee',
    "id_buku": '77941ea2-66f2-4e68-830c-54a3ebc1c130',
    "kode_eksemplar": "SMAN5/2024/XII/FIS/051-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'a1ce51c2-d850-4f6b-9b5a-5434ba3b80a8',
    "id_buku": '77941ea2-66f2-4e68-830c-54a3ebc1c130',
    "kode_eksemplar": "SMAN5/2024/XII/FIS/051-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'b89ee439-d275-459e-afe8-d97708668577',
    "id_buku": '77941ea2-66f2-4e68-830c-54a3ebc1c130',
    "kode_eksemplar": "SMAN5/2024/XII/FIS/051-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '60b54552-083b-4a83-a951-9b7754bc2d7a',
    "id_buku": '7a0168e5-0c72-4e5a-99a0-04f603f41ceb',
    "kode_eksemplar": "SMAN5/2024/XII/BIO/052-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '943a474a-07a5-404a-b98f-35c069c5d374',
    "id_buku": '7a0168e5-0c72-4e5a-99a0-04f603f41ceb',
    "kode_eksemplar": "SMAN5/2024/XII/BIO/052-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '04098e5e-794f-4854-bf69-773be682f119',
    "id_buku": '7a0168e5-0c72-4e5a-99a0-04f603f41ceb',
    "kode_eksemplar": "SMAN5/2024/XII/BIO/052-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '855e66f2-f066-459e-801b-d0de68d457c8',
    "id_buku": '7a0168e5-0c72-4e5a-99a0-04f603f41ceb',
    "kode_eksemplar": "SMAN5/2024/XII/BIO/052-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '58397a78-a3c8-40af-90a6-edf4de450c5c',
    "id_buku": '30188eb3-4ba9-4967-b7b1-b00a4676e2e2',
    "kode_eksemplar": "SMAN5/2024/XII/ING/053-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd9ca5ced-93f2-4ab1-8626-10c76ba5d9d2',
    "id_buku": '30188eb3-4ba9-4967-b7b1-b00a4676e2e2',
    "kode_eksemplar": "SMAN5/2024/XII/ING/053-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'cc41a2e0-762c-4d20-899a-68c0d25cc411',
    "id_buku": '30188eb3-4ba9-4967-b7b1-b00a4676e2e2',
    "kode_eksemplar": "SMAN5/2024/XII/ING/053-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '2202723d-f385-4410-9298-a7da9bfea9d6',
    "id_buku": '30188eb3-4ba9-4967-b7b1-b00a4676e2e2',
    "kode_eksemplar": "SMAN5/2024/XII/ING/053-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '763ae1e1-75ee-4ff3-a094-d1a31d39c9e8',
    "id_buku": '1a011179-0524-402a-ba8b-0bd14b5a6b06',
    "kode_eksemplar": "SMAN5/2024/XII/EKO/054-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'a928a22f-01f4-412e-97d9-bf3b33fdf58a',
    "id_buku": '1a011179-0524-402a-ba8b-0bd14b5a6b06',
    "kode_eksemplar": "SMAN5/2024/XII/EKO/054-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '5c60a8c3-bdf6-4c0e-b1f6-f283e35cb877',
    "id_buku": '1a011179-0524-402a-ba8b-0bd14b5a6b06',
    "kode_eksemplar": "SMAN5/2024/XII/EKO/054-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'ef8aaebb-b2f9-4426-847b-f23698f8952d',
    "id_buku": '1a011179-0524-402a-ba8b-0bd14b5a6b06',
    "kode_eksemplar": "SMAN5/2024/XII/EKO/054-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '1332ee88-fc36-4c07-95b3-dd1771f7b769',
    "id_buku": '6b0c9251-1966-43a0-8d75-c5e057543341',
    "kode_eksemplar": "SMAN5/2024/XII/KIM/055-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e3afe05c-363c-4754-aef0-ecb7080e9490',
    "id_buku": '6b0c9251-1966-43a0-8d75-c5e057543341',
    "kode_eksemplar": "SMAN5/2024/XII/KIM/055-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '9c839f89-4747-4749-8c24-16d92a582856',
    "id_buku": '6b0c9251-1966-43a0-8d75-c5e057543341',
    "kode_eksemplar": "SMAN5/2024/XII/KIM/055-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e32eb351-4d2f-4367-bf12-73855d23b5cb',
    "id_buku": '6b0c9251-1966-43a0-8d75-c5e057543341',
    "kode_eksemplar": "SMAN5/2024/XII/KIM/055-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '20970718-23e7-4cf9-bb1a-591a276b8132',
    "id_buku": 'b72c51d9-a98e-4ad5-a8c1-f0120d12d451',
    "kode_eksemplar": "SMAN5/2024/XII/PKN/056-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '82cda890-a279-4aec-97b0-a50fd65d0a71',
    "id_buku": 'b72c51d9-a98e-4ad5-a8c1-f0120d12d451',
    "kode_eksemplar": "SMAN5/2024/XII/PKN/056-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd3fef1ea-4125-4f6e-9baa-8bb3d7219395',
    "id_buku": 'b72c51d9-a98e-4ad5-a8c1-f0120d12d451',
    "kode_eksemplar": "SMAN5/2024/XII/PKN/056-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '433dde4d-68ca-4591-bc83-0bceb9b280f9',
    "id_buku": 'b72c51d9-a98e-4ad5-a8c1-f0120d12d451',
    "kode_eksemplar": "SMAN5/2024/XII/PKN/056-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e4e2200d-24dd-43ec-85d0-000b2ae234c6',
    "id_buku": '1ae56529-6dd4-447c-8dfc-04a2128f0a4d',
    "kode_eksemplar": "SMAN5/2024/XII/PJK/057-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '6511104a-9b46-4551-b90a-7c282c2d47ef',
    "id_buku": '1ae56529-6dd4-447c-8dfc-04a2128f0a4d',
    "kode_eksemplar": "SMAN5/2024/XII/PJK/057-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '3ee19c1b-d942-4258-8093-eca6c3a134ad',
    "id_buku": '1ae56529-6dd4-447c-8dfc-04a2128f0a4d',
    "kode_eksemplar": "SMAN5/2024/XII/PJK/057-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '939cc36c-3c2f-45d7-9590-dec1b8335dcf',
    "id_buku": '1ae56529-6dd4-447c-8dfc-04a2128f0a4d',
    "kode_eksemplar": "SMAN5/2024/XII/PJK/057-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '702c74e3-5b6e-447f-b619-7d41e36e0208',
    "id_buku": '6d067aa3-d33b-40a8-bfda-ef5defc4f8cd',
    "kode_eksemplar": "SMAN5/2024/XII/INF/058-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'aa468307-2f08-4357-bd8d-1c8abeac796e',
    "id_buku": '6d067aa3-d33b-40a8-bfda-ef5defc4f8cd',
    "kode_eksemplar": "SMAN5/2024/XII/INF/058-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '9b52ce38-f051-46f2-acc7-a1cc26970c7a',
    "id_buku": '6d067aa3-d33b-40a8-bfda-ef5defc4f8cd',
    "kode_eksemplar": "SMAN5/2024/XII/INF/058-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd99a6f01-6759-4be9-9eb5-737842a10358',
    "id_buku": '6d067aa3-d33b-40a8-bfda-ef5defc4f8cd',
    "kode_eksemplar": "SMAN5/2024/XII/INF/058-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '17c6d847-1bb1-4d02-8f4f-0eb8572fd508',
    "id_buku": '78d6bb8f-7390-47fb-8312-4eb54fda4903',
    "kode_eksemplar": "SMAN5/2024/XII/GEO/059-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '359a0194-e38a-4132-8d25-7424bcbce583',
    "id_buku": '78d6bb8f-7390-47fb-8312-4eb54fda4903',
    "kode_eksemplar": "SMAN5/2024/XII/GEO/059-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'ca25cc76-a974-465f-9b3d-5f2d895a3cd2',
    "id_buku": '78d6bb8f-7390-47fb-8312-4eb54fda4903',
    "kode_eksemplar": "SMAN5/2024/XII/GEO/059-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '3a2d9175-d032-40e2-aec5-c8259b14859b',
    "id_buku": '78d6bb8f-7390-47fb-8312-4eb54fda4903',
    "kode_eksemplar": "SMAN5/2024/XII/GEO/059-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '734aef36-3481-4600-b4f0-5cff508557a1',
    "id_buku": '950936c3-091e-4fe5-be1a-7d940affb250',
    "kode_eksemplar": "SMAN5/2018/XII/FIS/060-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '6f793baf-8b9b-43ea-856e-158c41460d0b',
    "id_buku": '950936c3-091e-4fe5-be1a-7d940affb250',
    "kode_eksemplar": "SMAN5/2018/XII/FIS/060-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '916ee69d-9546-4d6d-ab1b-b94c14fa7aec',
    "id_buku": '950936c3-091e-4fe5-be1a-7d940affb250',
    "kode_eksemplar": "SMAN5/2018/XII/FIS/060-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '2057172d-014f-49d0-a187-9ac0201f585d',
    "id_buku": '950936c3-091e-4fe5-be1a-7d940affb250',
    "kode_eksemplar": "SMAN5/2018/XII/FIS/060-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '06572afd-0071-4ed6-9d70-f6d36b937d3b',
    "id_buku": 'fdc7262a-58df-4aa6-9bb2-dfbfe19045eb',
    "kode_eksemplar": "SMAN5/2018/XII/MAT/061-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '620ca284-db8b-41e4-bd65-f3ce1c53a799',
    "id_buku": 'fdc7262a-58df-4aa6-9bb2-dfbfe19045eb',
    "kode_eksemplar": "SMAN5/2018/XII/MAT/061-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '07942457-55e1-4a95-b530-0c25e50923b6',
    "id_buku": 'fdc7262a-58df-4aa6-9bb2-dfbfe19045eb',
    "kode_eksemplar": "SMAN5/2018/XII/MAT/061-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'e14945ab-4228-41ff-9ac0-c03cbad49f7f',
    "id_buku": 'fdc7262a-58df-4aa6-9bb2-dfbfe19045eb',
    "kode_eksemplar": "SMAN5/2018/XII/MAT/061-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'a84292bb-4a24-4fd7-9026-ddfdf1c09d7a',
    "id_buku": '047465f0-ec2c-4a88-ac3c-66d391dfccd7',
    "kode_eksemplar": "SMAN5/2018/XII/SOS/062-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'eb9335fd-000f-4ee4-820a-a87b32d5b162',
    "id_buku": '047465f0-ec2c-4a88-ac3c-66d391dfccd7',
    "kode_eksemplar": "SMAN5/2018/XII/SOS/062-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'b6b09db1-131a-4406-b020-f25ccfc5f8f6',
    "id_buku": '047465f0-ec2c-4a88-ac3c-66d391dfccd7',
    "kode_eksemplar": "SMAN5/2018/XII/SOS/062-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'f1530b89-3a7e-4bc6-805d-15f0c693de47',
    "id_buku": '047465f0-ec2c-4a88-ac3c-66d391dfccd7',
    "kode_eksemplar": "SMAN5/2018/XII/SOS/062-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '914f767b-dc28-4711-b903-326f5954e1c7',
    "id_buku": '1368e1b4-9e77-47ad-b0e7-20266f84f93b',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/063-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '3611c05a-5c14-4b99-bdc5-e304ced2b0da',
    "id_buku": '1368e1b4-9e77-47ad-b0e7-20266f84f93b',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/063-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4243b019-84b0-4a26-b63c-6afe6a298f52',
    "id_buku": '1368e1b4-9e77-47ad-b0e7-20266f84f93b',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/063-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '606de916-0ddc-4124-b9a1-93f5061ad202',
    "id_buku": '1368e1b4-9e77-47ad-b0e7-20266f84f93b',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/063-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '347bd0a9-570b-497a-b2d6-d2098b05f90b',
    "id_buku": '192a704e-e63c-4e91-83fa-00b15eb6a9ed',
    "kode_eksemplar": "SMAN5/2020/FK/NVL/064-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '0dcb6af6-3d23-4df9-b53c-389d0f73c51c',
    "id_buku": '192a704e-e63c-4e91-83fa-00b15eb6a9ed',
    "kode_eksemplar": "SMAN5/2020/FK/NVL/064-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '1a7edade-5f4f-4d57-abdc-23af9fa4009f',
    "id_buku": '192a704e-e63c-4e91-83fa-00b15eb6a9ed',
    "kode_eksemplar": "SMAN5/2020/FK/NVL/064-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'a4aeef23-cc50-4352-b530-4bc7dcfe2429',
    "id_buku": '192a704e-e63c-4e91-83fa-00b15eb6a9ed',
    "kode_eksemplar": "SMAN5/2020/FK/NVL/064-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '73c211f2-ac5c-4c53-8057-b8cca0ebd379',
    "id_buku": '64ee554a-c1d2-4531-9f66-f48185c806e5',
    "kode_eksemplar": "SMAN5/2022/FK/NVL/065-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '9cd18035-ac19-4fab-bef8-fee904f040c8',
    "id_buku": '64ee554a-c1d2-4531-9f66-f48185c806e5',
    "kode_eksemplar": "SMAN5/2022/FK/NVL/065-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'c6ad900e-1ee0-433a-8e35-4f42e071e6e9',
    "id_buku": '64ee554a-c1d2-4531-9f66-f48185c806e5',
    "kode_eksemplar": "SMAN5/2022/FK/NVL/065-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '74e9ef8c-2d01-4d0e-9108-46ec3f2dea35',
    "id_buku": '64ee554a-c1d2-4531-9f66-f48185c806e5',
    "kode_eksemplar": "SMAN5/2022/FK/NVL/065-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'f81418df-f815-4ef9-89e1-5cef9579bfc6',
    "id_buku": '4828f715-e284-4e9f-b68f-d89b2db05727',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/066-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '5b11b04b-cf9b-4c69-bad2-81deb07ef569',
    "id_buku": '4828f715-e284-4e9f-b68f-d89b2db05727',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/066-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '235bf99e-c71e-42b1-90f5-8fef62981fa0',
    "id_buku": '4828f715-e284-4e9f-b68f-d89b2db05727',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/066-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '75575cf7-9a6b-4bb8-bfbe-ee749aa0a823',
    "id_buku": '4828f715-e284-4e9f-b68f-d89b2db05727',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/066-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'd8f63814-92d6-4ee3-96f7-9510f6efb980',
    "id_buku": 'ae509b53-0479-4c3e-92d9-5c52f2a571a9',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/067-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4430a85f-56cb-46cd-b297-556a1bc2a4a5',
    "id_buku": 'ae509b53-0479-4c3e-92d9-5c52f2a571a9',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/067-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '51b5cdca-4aca-459a-acdb-04bdab64511e',
    "id_buku": 'ae509b53-0479-4c3e-92d9-5c52f2a571a9',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/067-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4f6e7f9b-c3dc-4ef7-a6e9-49078d157386',
    "id_buku": 'ae509b53-0479-4c3e-92d9-5c52f2a571a9',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/067-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '37708bdc-ab52-4101-aa71-a59c28ae20ed',
    "id_buku": 'f4eb1854-efd2-441b-aa72-f794d3e5193d',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/068-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '9d6bdfcc-a232-4779-8eac-e9893740d277',
    "id_buku": 'f4eb1854-efd2-441b-aa72-f794d3e5193d',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/068-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '193484a8-d6ce-46fe-baf3-11cd87ec2a32',
    "id_buku": 'f4eb1854-efd2-441b-aa72-f794d3e5193d',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/068-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '8818e668-c34a-4359-bfd8-8e037621f2fe',
    "id_buku": 'f4eb1854-efd2-441b-aa72-f794d3e5193d',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/068-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '4d0f787c-adec-4f17-b619-f4411aca951c',
    "id_buku": '69117cf6-eb2c-484c-909f-4a4c9facea8d',
    "kode_eksemplar": "SMAN5/2024/FK/NVL/069-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'b8bbdb6b-ea12-439c-9bb5-a571a4e5e9d5',
    "id_buku": '69117cf6-eb2c-484c-909f-4a4c9facea8d',
    "kode_eksemplar": "SMAN5/2024/FK/NVL/069-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '23b4c51b-3c73-46da-8b1c-77d5cfcf6faa',
    "id_buku": '69117cf6-eb2c-484c-909f-4a4c9facea8d',
    "kode_eksemplar": "SMAN5/2024/FK/NVL/069-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '028badc7-d8ee-4380-8377-5a4f53def507',
    "id_buku": '69117cf6-eb2c-484c-909f-4a4c9facea8d',
    "kode_eksemplar": "SMAN5/2024/FK/NVL/069-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '2752d35a-0ebb-4289-99ce-5c223ee72aa2',
    "id_buku": '16e97833-bf9c-4b64-b3c7-01656ae59d82',
    "kode_eksemplar": "SMAN5/2010/FK/NVL/070-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'c61f595e-28bb-46c6-978f-8381be7bb375',
    "id_buku": '16e97833-bf9c-4b64-b3c7-01656ae59d82',
    "kode_eksemplar": "SMAN5/2010/FK/NVL/070-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'ed7a4844-a650-4e25-b808-5f6c421d0e13',
    "id_buku": '16e97833-bf9c-4b64-b3c7-01656ae59d82',
    "kode_eksemplar": "SMAN5/2010/FK/NVL/070-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'c97e3182-3e52-417f-afd7-38cc29d62e8c',
    "id_buku": '16e97833-bf9c-4b64-b3c7-01656ae59d82',
    "kode_eksemplar": "SMAN5/2010/FK/NVL/070-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'fa9e5fb9-bc7f-4381-9a1e-23d20ddbacd1',
    "id_buku": 'd63134fc-165c-4b20-bb0f-679977be6031',
    "kode_eksemplar": "SMAN5/2025/FK/NVL/071-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '6a33e839-398b-4c8d-9b16-93c389190f5d',
    "id_buku": 'd63134fc-165c-4b20-bb0f-679977be6031',
    "kode_eksemplar": "SMAN5/2025/FK/NVL/071-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'c450efdc-b591-43d8-846d-e808d743d56a',
    "id_buku": 'd63134fc-165c-4b20-bb0f-679977be6031',
    "kode_eksemplar": "SMAN5/2025/FK/NVL/071-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '754f611d-8e02-4857-af8f-66580d6ec0fd',
    "id_buku": 'd63134fc-165c-4b20-bb0f-679977be6031',
    "kode_eksemplar": "SMAN5/2025/FK/NVL/071-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'c3e0f097-b059-4d7c-9aae-0dfa4942fe88',
    "id_buku": '24b8f4ec-879e-4b2f-be40-07a93ca47f5f',
    "kode_eksemplar": "SMAN5/2019/FK/NVL/072-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '3bb995db-bc27-4588-b5d6-29d4320c9f34',
    "id_buku": '24b8f4ec-879e-4b2f-be40-07a93ca47f5f',
    "kode_eksemplar": "SMAN5/2019/FK/NVL/072-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '21760942-44ab-49e2-827d-16f3a068d5c1',
    "id_buku": '24b8f4ec-879e-4b2f-be40-07a93ca47f5f',
    "kode_eksemplar": "SMAN5/2019/FK/NVL/072-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '6f84225f-e8e6-41e9-bb88-5f14343a329b',
    "id_buku": '24b8f4ec-879e-4b2f-be40-07a93ca47f5f',
    "kode_eksemplar": "SMAN5/2019/FK/NVL/072-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'c5f43f4c-3a1f-41e8-95c8-23cda0d8c5ed',
    "id_buku": 'b18ecab3-85a3-460a-8bf5-ddc56c0e0961',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/073-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '51f07027-2682-40dd-a156-12420d8b62bb',
    "id_buku": 'b18ecab3-85a3-460a-8bf5-ddc56c0e0961',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/073-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '7ef21a52-acaf-4abf-a5f7-90e441895aad',
    "id_buku": 'b18ecab3-85a3-460a-8bf5-ddc56c0e0961',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/073-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '45978625-35a9-4478-8752-824bdbe6c394',
    "id_buku": 'b18ecab3-85a3-460a-8bf5-ddc56c0e0961',
    "kode_eksemplar": "SMAN5/2021/FK/NVL/073-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '23c55ddf-f8ec-42bb-a6ce-120ecefcb1b6',
    "id_buku": 'c16a05e4-317e-40a2-a716-75e7e34ccd58',
    "kode_eksemplar": "SMAN5/2025/FK/NVL/074-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": 'dcf05693-c4d2-414f-a546-811f24360996',
    "id_buku": 'c16a05e4-317e-40a2-a716-75e7e34ccd58',
    "kode_eksemplar": "SMAN5/2025/FK/NVL/074-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '6000d871-cdb5-4e84-bb61-463cedc163ac',
    "id_buku": 'c16a05e4-317e-40a2-a716-75e7e34ccd58',
    "kode_eksemplar": "SMAN5/2025/FK/NVL/074-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '7bd35232-af65-46da-beba-d34e5a47513d',
    "id_buku": 'c16a05e4-317e-40a2-a716-75e7e34ccd58',
    "kode_eksemplar": "SMAN5/2025/FK/NVL/074-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '128d9869-e296-4e14-95d8-e3bd9dd994dd',
    "id_buku": '72f85209-483e-4602-85ee-c760cb5ae000',
    "kode_eksemplar": "SMAN5/2020/FK/NVL/075-A",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '2f274c91-168a-4320-8bf1-0ccc144d5ba1',
    "id_buku": '72f85209-483e-4602-85ee-c760cb5ae000',
    "kode_eksemplar": "SMAN5/2020/FK/NVL/075-B",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '1230c345-791d-4e6c-8e58-6c2c62958a0e',
    "id_buku": '72f85209-483e-4602-85ee-c760cb5ae000',
    "kode_eksemplar": "SMAN5/2020/FK/NVL/075-C",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  },
  {
    "id_eksemplar": '36659eed-5398-46c7-bbfd-5c71500ee85f',
    "id_buku": '72f85209-483e-4602-85ee-c760cb5ae000',
    "kode_eksemplar": "SMAN5/2020/FK/NVL/075-D",
    "kondisi": "Baik",
    "status_ketersediaan": "Tersedia"
  }
],
  kunjungan: [],
  peminjaman: [
    { id_peminjaman: 'cdbdff6b-e0bb-4006-9515-9b21379a028f', id_anggota: '7ea92203-defd-4c03-9eb1-bc9673348ee6', tanggal_pinjam: '2026-10-30', tanggal_jatuh_tempo: '2026-11-02', tanggal_kembali: null, status_peminjaman: 'Dipinjam', id_petugas: 'ed24dfb4-2793-480b-9573-85c6605e6991' }
  ],
  detail_peminjaman: [
    { id_detail: 'fc600ddc-d379-4846-9144-6bb9241f9275', id_peminjaman: 'cdbdff6b-e0bb-4006-9515-9b21379a028f', id_eksemplar: 'b958d8da-174a-4ae8-bfd1-44befd0c4f36', kondisi_saat_pinjam: 'Baik' }
  ],
  pengembalian: [],
  reservasi: [],
  ulasan: [],
  notifikasi: [],
    kerusakan: [],
    audit_log: [
    {
      id_log: 'e5f98533-2b3c-4137-9b07-046a8b55c4b6',
      waktu: new Date('2026-10-26T07:15:00'),
      ip_address: '127.0.0.1',
      username: 'admin',
      peran: 'Admin',
      aksi: 'LOGIN_SUKSES',
      status: 'BERHASIL',
      keterangan: 'Petugas Administrator berhasil login ke portal manajemen.'
    },
    {
      id_log: '946f5cfd-655d-4287-b551-77edcc0bae19',
      waktu: new Date('2026-10-26T08:30:12'),
      ip_address: '192.168.1.45',
      username: '0106149627',
      peran: 'Siswa',
      aksi: 'AKSES_ADMIN_DITOLAK',
      status: 'DITOLAK_403',
      keterangan: 'Upaya akses terlarang ke rute /petugas oleh akun siswa.'
    },
    {
      id_log: '01474050-d0e6-4c7c-9051-372080a192b3',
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
      id_pinjam_kelas: 'aaf4e62e-8af3-46d0-897b-7b87b3b6c09f',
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
      id_pinjam_kelas: 'ec8d1cdb-f401-4994-9a63-469f17705fc2',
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

async function executeMockQuery(sql, params = []) {
  const cleanSql = sql.trim().replace(/\s+/g, ' ');
  const lower = cleanSql.toLowerCase();

  // UPDATE anggota (skor perilaku, sentimen, status, tanggungan)
  if (lower.startsWith('update anggota set')) {
    const targetId = params.length > 0 ? params[params.length - 1] : null;
    const member = data.anggota.find(a => sameId(a.id_anggota, targetId));
    if (member) {
      if (lower.includes('nama =') && lower.includes('no_telepon =')) {
        if (params[0] !== undefined) member.nama = params[0];
        if (params[1] !== undefined) member.email = params[1];
        if (params[2] !== undefined) member.no_telepon = params[2];
        if (params[3] !== undefined) member.alamat = params[3];
        if (params[4] !== undefined) member.status_keanggotaan = params[4];
      }
      if (lower.includes('skor_perilaku')) {
        if (params[0] !== undefined) member.skor_perilaku = Number(params[0]);
        if (params[1] !== undefined) member.sentimen = params[1];
        if (params[2] !== undefined) member.flag_kerusakan = params[2] ? 1 : 0;
        if (params[3] !== undefined) member.keterangan_tanggungan = params[3];
        if (params[4] !== undefined) member.status_keanggotaan = params[4];
      } else if (lower.includes('flag_kerusakan')) {
        member.flag_kerusakan = 1;
      }
    }
    return { affectedRows: member ? 1 : 0 };
  }

  if (lower.startsWith('delete from anggota')) {
    const targetId = params[0];
    data.anggota = data.anggota.filter(a => !sameId(a.id_anggota, targetId));
    return { affectedRows: 1 };
  }

  // Centralized DELETE handlers (must run BEFORE SELECT 'from <table>' matchers!)
  if (lower.startsWith('delete from kerusakan')) {
    if (lower.includes('id_eksemplar = ?')) {
      data.kerusakan = data.kerusakan.filter(k => !sameId(k.id_eksemplar, params[0]));
    }
    return { affectedRows: 1 };
  }

  if (lower.startsWith('delete from pengembalian')) {
    if (lower.includes('id_detail = ?')) {
      data.pengembalian = data.pengembalian.filter(pg => !sameId(pg.id_detail, params[0]));
    }
    return { affectedRows: 1 };
  }

  if (lower.startsWith('delete from detail_peminjaman')) {
    if (lower.includes('id_eksemplar = ?')) {
      data.detail_peminjaman = data.detail_peminjaman.filter(dp => !sameId(dp.id_eksemplar, params[0]));
    }
    return { affectedRows: 1 };
  }

  if (lower.startsWith('delete from peminjaman')) {
    if (lower.includes('id_peminjaman = ?')) {
      data.peminjaman = data.peminjaman.filter(p => !sameId(p.id_peminjaman, params[0]));
    }
    return { affectedRows: 1 };
  }

  if (lower.startsWith('delete from reservasi')) {
    if (lower.includes('id_buku = ?')) {
      data.reservasi = data.reservasi.filter(r => !sameId(r.id_buku, params[0]));
    } else if (lower.includes('id_reservasi = ?')) {
      data.reservasi = data.reservasi.filter(r => !sameId(r.id_reservasi, params[0]));
    }
    return { affectedRows: 1 };
  }

  if (lower.startsWith('delete from eksemplar')) {
    if (lower.includes('id_buku = ?')) {
      data.eksemplar = data.eksemplar.filter(e => !sameId(e.id_buku, params[0]));
    } else if (lower.includes('id_eksemplar = ?')) {
      data.eksemplar = data.eksemplar.filter(e => !sameId(e.id_eksemplar, params[0]));
    }
    return { affectedRows: 1 };
  }

  if (lower.startsWith('delete from buku')) {
    const id = params[0];
    data.buku = data.buku.filter(b => !sameId(b.id_buku, id));
    data.eksemplar = data.eksemplar.filter(e => !sameId(e.id_buku, id));
    return { affectedRows: 1 };
  }

  if (lower.startsWith('delete from petugas')) {
    data.petugas = data.petugas.filter(pt => !sameId(pt.id_petugas, params[0]));
    return { affectedRows: 1 };
  }

  if (lower.startsWith('delete from pinjam_kelas')) {
    data.pinjam_kelas = data.pinjam_kelas.filter(r => !sameId(r.id_pinjam_kelas, params[0]));
    return { affectedRows: 1 };
  }

  // Query Audit Log
  if (lower.includes('from audit_log')) {
    return [...data.audit_log].reverse();
  }
  if (lower.startsWith('insert into audit_log')) {
    const newLog = {
      id_log: newUuid(),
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

  // 1. SELECT MAX(id_anggota) / COUNT anggota untuk generator nomor anggota
  if (lower.includes('select max(id_anggota)')) {
    return [{ lastId: data.anggota.length }];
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
    const today = new Date().toISOString().split('T')[0];
    const lateCount = data.peminjaman.filter(p => p.status_peminjaman === 'Dipinjam' && p.tanggal_jatuh_tempo < today).length;
    return [{ pinjamTerlambat: lateCount }];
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
    const aid = params[0];
    const cnt = aid
      ? data.peminjaman.filter(p => sameId(p.id_anggota, aid) && p.status_peminjaman === 'Dipinjam').length
      : data.peminjaman.filter(p => p.status_peminjaman === 'Dipinjam').length;
    return [{ activeCount: cnt }];
  }
  if (lower.includes('max(nomor_antrean)') || lower.includes('maxantrean')) {
    let list = data.reservasi.filter(r => r.status_reservasi === 'Menunggu' || r.status_reservasi === 'Siap Diambil');
    if (params.length > 0) {
      list = list.filter(r => sameId(r.id_buku, params[0]));
    }
    const maxVal = list.reduce((m, r) => Math.max(m, r.nomor_antrean || 0), 0);
    return [{ maxAntrean: maxVal }];
  }
  if (lower.includes('avg(rating)') || lower.includes('avgrating')) {
    const targetBookId = params[0];
    const reviews = targetBookId ? data.ulasan.filter(u => sameId(u.id_buku, targetBookId)) : data.ulasan;
    if (reviews.length === 0) return [{ avgRating: 0 }];
    const avg = reviews.reduce((sum, u) => sum + Number(u.rating || 0), 0) / reviews.length;
    return [{ avgRating: Number(avg.toFixed(2)) }];
  }
  if (lower.includes('count(*) as total from eksemplar')) {
    const bid = params[0];
    const cnt = bid ? data.eksemplar.filter(e => sameId(e.id_buku, bid)).length : data.eksemplar.length;
    return [{ total: cnt }];
  }
  if (lower.includes('count(*) as tersedia from eksemplar')) {
    const bid = params[0];
    const cnt = bid
      ? data.eksemplar.filter(e => sameId(e.id_buku, bid) && e.status_ketersediaan === 'Tersedia').length
      : data.eksemplar.filter(e => e.status_ketersediaan === 'Tersedia').length;
    return [{ tersedia: cnt }];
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
    const id = newUuid();
    let newMember;
    if (params.length >= 9) {
      newMember = {
        id_anggota: id,
        nomor_anggota: params[0],
        nisn: params[1] || null,
        nama: params[2],
        kelas: params[3] || null,
        email: params[4] || '',
        no_telepon: params[5] || '',
        alamat: params[6] || '',
        status_keanggotaan: params[7] || 'Aktif',
        tanggal_daftar: params[8] || new Date().toISOString().split('T')[0],
        skor_perilaku: 100,
        sentimen: 'Positif (Disiplin)',
        flag_kerusakan: 0,
        created_at: new Date()
      };
    } else if (params.length >= 7) {
      newMember = {
        id_anggota: id,
        nomor_anggota: params[0],
        nama: params[1],
        email: params[2],
        no_telepon: params[3],
        alamat: params[4],
        status_keanggotaan: params[5] || 'Aktif',
        tanggal_daftar: params[6] || new Date().toISOString().split('T')[0],
        skor_perilaku: 100,
        sentimen: 'Positif (Disiplin)',
        flag_kerusakan: 0,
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
        skor_perilaku: 100,
        sentimen: 'Positif (Disiplin)',
        flag_kerusakan: 0,
        created_at: new Date()
      };
    }
    data.anggota.unshift(newMember);
    return { insertId: id, affectedRows: 1 };
  }

  // 6. INSERT INTO kunjungan
  if (lower.startsWith('insert into kunjungan')) {
    const id = newUuid();
    const newVisit = {
      id_kunjungan: id,
      id_anggota: params[0],
      keperluan: params[1],
      waktu: new Date()
    };
    data.kunjungan.unshift(newVisit);
    return { insertId: id, affectedRows: 1 };
  }

  // 7. INSERT / UPDATE notifikasi
  if (lower.includes('insert into notifikasi')) {
    const id = newUuid();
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
  if (lower.startsWith('update notifikasi')) {
    const n = data.notifikasi.find(item => sameId(item.id_notifikasi, params[0]));
    if (n) n.status_kirim = 'Dibaca';
    return { affectedRows: n ? 1 : 0 };
  }

  // 8. INSERT / DELETE ulasan
  if (lower.startsWith('insert into ulasan')) {
    const id = newUuid();
    data.ulasan.unshift({
      id_ulasan: id,
      id_buku: params[0],
      id_anggota: params[1],
      rating: params[2],
      komentar: params[3],
      ulasan: params[3],
      tanggal_ulasan: new Date()
    });
    return { insertId: id, affectedRows: 1 };
  }
  if (lower.startsWith('delete from ulasan')) {
    if (lower.includes('id_buku = ?')) {
      data.ulasan = data.ulasan.filter(u => !sameId(u.id_buku, params[0]));
    } else {
      data.ulasan = data.ulasan.filter(u => !sameId(u.id_ulasan, params[0]));
    }
    return { affectedRows: 1 };
  }

  // 9. INSERT & UPDATE reservasi
  if (lower.startsWith('insert into reservasi')) {
    const id = newUuid();
    const id_anggota = params[0];
    const id_buku = params[1];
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
    const targetId = params[params.length - 1];
    const r = data.reservasi.find(item => sameId(item.id_reservasi, targetId));
    if (r) {
      if (lower.includes("'selesai (diambil)'") || lower.includes("'selesai'")) {
        r.status_reservasi = 'Selesai (Diambil)';
      } else if (lower.includes("'dibatalkan'")) {
        r.status_reservasi = 'Dibatalkan';
      } else if (lower.includes("'siap diambil'")) {
        r.status_reservasi = 'Siap Diambil';
        if (params.length > 0 && typeof params[0] === 'string' && params[0].includes('-') && !isUuid(params[0])) {
          r.batas_pengambilan = params[0];
        }
      } else if (lower.includes("'menunggu'")) {
        r.status_reservasi = 'Menunggu';
      } else if (params.length > 0 && typeof params[0] === 'string' && !params[0].includes('-')) {
        r.status_reservasi = params[0];
      }
    }
    return { affectedRows: r ? 1 : 0 };
  }

  // 9b. INSERT & UPDATE peminjaman
  if (lower.includes('insert into peminjaman')) {
    const newId = newUuid();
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
      id_anggota: params[0],
      id_petugas: params[1] || data.petugas[0].id_petugas,
      tanggal_pinjam: tglPinjam,
      tanggal_jatuh_tempo: tglTempo,
      status_peminjaman: stPinjam,
      created_at: new Date()
    });
    return { insertId: newId, affectedRows: 1 };
  }

  if (lower.startsWith('update peminjaman')) {
    const targetId = params[params.length - 1];
    const p = data.peminjaman.find(item => sameId(item.id_peminjaman, targetId));
    if (p && lower.includes("'selesai'")) {
      p.status_peminjaman = 'Selesai';
    }
    return { affectedRows: p ? 1 : 0 };
  }

  // 9c. INSERT INTO detail_peminjaman
  if (lower.includes('insert into detail_peminjaman')) {
    const newDetailId = newUuid();
    const newDetail = {
      id_detail: newDetailId,
      id_peminjaman: params[0],
      id_eksemplar: params[1],
      kondisi_saat_pinjam: params[2] || 'Baik'
    };
    data.detail_peminjaman.push(newDetail);
    return { insertId: newDetailId, affectedRows: 1 };
  }

  // 10. CRUD kategori
  if (lower.startsWith('insert into kategori')) {
    const id = newUuid();
    data.kategori.push({ id_kategori: id, nama_kategori: params[0] });
    return { insertId: id, affectedRows: 1 };
  }
  if (lower.startsWith('update kategori')) {
    const k = data.kategori.find(item => sameId(item.id_kategori, params[1]));
    if (k) k.nama_kategori = params[0];
    return { affectedRows: k ? 1 : 0 };
  }
  if (lower.startsWith('delete from kategori')) {
    data.kategori = data.kategori.filter(k => !sameId(k.id_kategori, params[0]));
    return { affectedRows: 1 };
  }
  if (lower.includes('from kategori')) {
    return data.kategori.map(k => ({
      ...k,
      total_buku: data.buku.filter(b => sameId(b.id_kategori, k.id_kategori)).length
    })).sort((a, b) => a.nama_kategori.localeCompare(b.nama_kategori));
  }

  // 11. SELECT * FROM anggota
  if (lower.includes('from anggota')) {
    let list = data.anggota.map(a => {
      const pinjam_aktif = data.peminjaman.filter(p => sameId(p.id_anggota, a.id_anggota) && p.status_peminjaman === 'Dipinjam').length;
      const total_kunjungan = data.kunjungan.filter(k => sameId(k.id_anggota, a.id_anggota)).length;
      return { ...a, pinjam_aktif, total_kunjungan };
    });

    if (params.length > 0 && lower.includes('where')) {
      if (lower.includes('id_anggota = ?')) {
        list = list.filter(a => sameId(a.id_anggota, params[0]));
      } else if (lower.includes('like ?')) {
        const val = String(params[0]).replace(/%/g, '').toLowerCase().trim();
        list = list.filter(a =>
          a.nama.toLowerCase().includes(val) ||
          String(a.nomor_anggota || '').toLowerCase().includes(val) ||
          String(a.nisn || '').toLowerCase().includes(val) ||
          String(a.kelas || '').toLowerCase().includes(val) ||
          String(a.email || '').toLowerCase().includes(val)
        );
      } else if (lower.includes('where nomor_anggota = ?')) {
        const val = String(params[0] || '').trim().toLowerCase();
        list = list.filter(a => String(a.nomor_anggota || '').toLowerCase() === val);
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
      const m = data.anggota.find(a => sameId(a.id_anggota, k.id_anggota));
      return {
        ...k,
        nama_anggota: m ? m.nama : 'Pengunjung Umum',
        nomor_anggota: m ? m.nomor_anggota : '-'
      };
    });
    if (lower.includes('where id_anggota = ?')) {
      list = list.filter(k => sameId(k.id_anggota, params[0]));
    }
    return list;
  }

  // 13. SELECT buku / katalog
  if (lower.includes('from buku')) {
    let list = data.buku.map(b => {
      const k = data.kategori.find(kat => sameId(kat.id_kategori, b.id_kategori));
      const count_tersedia = data.eksemplar.filter(e => sameId(e.id_buku, b.id_buku) && e.status_ketersediaan === 'Tersedia').length;
      const count_eksemplar = data.eksemplar.filter(e => sameId(e.id_buku, b.id_buku)).length;
      const total_dipinjam = data.peminjaman.length;
      return {
        ...b,
        nama_kategori: k ? k.nama_kategori : 'Buku Mata Pelajaran',
        count_tersedia: count_tersedia || b.jumlah_tersedia || 0,
        count_eksemplar: count_eksemplar || b.jumlah_buku || 0,
        total_dipinjam
      };
    });

    // 13a. Specific book by ID
    if (lower.includes('where b.id_buku = ?') || lower.includes('where id_buku = ?')) {
      return list.filter(b => sameId(b.id_buku, params[0]));
    }

    // 13b. Filter by lokasi_rak
    if (lower.includes('lokasi_rak = ?') || lower.includes('b.lokasi_rak = ?')) {
      const rakParam = params.find(p => typeof p === 'string' && !isUuid(p) && (p.toLowerCase().includes('rak') || p.toLowerCase().includes('kelas')));
      if (rakParam) {
        list = list.filter(b => b.lokasi_rak && b.lokasi_rak.toLowerCase().trim() === rakParam.toLowerCase().trim());
      }
    } else if (lower.includes("lokasi_rak = '") || lower.includes("b.lokasi_rak = '")) {
      const match = cleanSql.match(/lokasi_rak\s*=\s*'([^']+)'/i);
      if (match) {
        list = list.filter(b => b.lokasi_rak && b.lokasi_rak.toLowerCase().trim() === match[1].toLowerCase().trim());
      }
    }

    // 13c. Filter by id_kategori (UUID)
    if (lower.includes('b.id_kategori = ?') || lower.includes('id_kategori = ?')) {
      const katParam = params.find(p => isUuid(p) || data.kategori.some(k => sameId(k.id_kategori, p)));
      if (katParam !== undefined) {
        list = list.filter(b => sameId(b.id_kategori, katParam));
      }
    } else if (lower.includes("id_kategori = '") || lower.includes("b.id_kategori = '")) {
      const match = cleanSql.match(/id_kategori\s*=\s*'([^']+)'/i);
      if (match) {
        list = list.filter(b => sameId(b.id_kategori, match[1]));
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

  // 14. INSERT & SELECT eksemplar
  if (lower.startsWith('insert into eksemplar')) {
    const newEksId = newUuid();
    data.eksemplar.push({
      id_eksemplar: newEksId,
      id_buku: params[0],
      kode_eksemplar: params[1],
      kondisi: 'Baik',
      status_ketersediaan: 'Tersedia'
    });
    return { insertId: newEksId, affectedRows: 1 };
  }

  if (lower.includes('from eksemplar')) {
    let list = data.eksemplar.map(e => {
      const b = data.buku.find(bk => sameId(bk.id_buku, e.id_buku));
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
    if (lower.includes("status_ketersediaan = 'dipinjam'")) {
      list = list.filter(e => e.status_ketersediaan === 'Dipinjam');
    } else if (lower.includes("status_ketersediaan = 'tersedia'") || lower.includes("status_ketersediaan = ?")) {
      list = list.filter(e => e.status_ketersediaan === 'Tersedia');
    }
    if (lower.includes('where id_buku = ?') || lower.includes('where e.id_buku = ?')) {
      list = list.filter(e => sameId(e.id_buku, params[0]));
    } else if (lower.includes("id_buku = '") || lower.includes("e.id_buku = '")) {
      const match = cleanSql.match(/id_buku\s*=\s*'([^']+)'/i);
      if (match) {
        list = list.filter(e => sameId(e.id_buku, match[1]));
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
      const m = data.anggota.find(a => sameId(a.id_anggota, u.id_anggota));
      const bk = data.buku.find(b => sameId(b.id_buku, u.id_buku));
      return {
        ...u,
        judul_buku: bk ? bk.judul : 'Buku',
        cover: bk ? bk.cover : null,
        nama_anggota: m ? m.nama : 'Anggota',
        nomor_anggota: m ? m.nomor_anggota : '-'
      };
    });
    if (lower.includes('where id_ulasan = ?')) {
      list = list.filter(u => sameId(u.id_ulasan, params[0]));
    } else if (lower.includes('where u.id_buku = ?') || lower.includes('where id_buku = ?')) {
      list = list.filter(u => sameId(u.id_buku, params[0]));
    }
    return list;
  }

  // 16. SELECT reservasi
  if (lower.includes('from reservasi')) {
    let list = data.reservasi.map(r => {
      const a = data.anggota.find(m => sameId(m.id_anggota, r.id_anggota));
      const b = data.buku.find(bk => sameId(bk.id_buku, r.id_buku));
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
      return list.filter(r => sameId(r.id_reservasi, params[0]));
    }
    if (lower.includes('id_anggota = ?') && lower.includes('id_buku = ?')) {
      return list.filter(r => sameId(r.id_anggota, params[0]) && sameId(r.id_buku, params[1]) && (r.status_reservasi === 'Menunggu' || r.status_reservasi === 'Siap Diambil'));
    }
    if (lower.includes('id_anggota = ?') || lower.includes('r.id_anggota = ?')) {
      list = list.filter(r => sameId(r.id_anggota, params[0]));
    }
    if (lower.includes('id_buku = ?') && lower.includes("status_reservasi = 'menunggu'")) {
      list = list.filter(r => sameId(r.id_buku, params[0]) && r.status_reservasi === 'Menunggu');
    }
    if (lower.includes('r.status_reservasi = ?') || lower.includes('status_reservasi = ?')) {
      const stParam = params.find(p => typeof p === 'string' && ['Menunggu', 'Siap Diambil', 'Selesai', 'Selesai (Diambil)', 'Dibatalkan', 'Kedaluwarsa (Batal)'].includes(p));
      if (stParam) {
        list = list.filter(r => r.status_reservasi === stParam);
      }
    }
    if (lower.includes("status_reservasi in ('menunggu', 'siap diambil')")) {
      list = list.filter(r => r.status_reservasi === 'Menunggu' || r.status_reservasi === 'Siap Diambil');
    }
    if (lower.includes('limit 5')) {
      return list.slice(0, 5);
    }
    return list;
  }

  // 18b. SELECT FROM detail_peminjaman
  if (lower.includes('from detail_peminjaman')) {
    let list = data.detail_peminjaman.map(dp => {
      const p = data.peminjaman.find(item => sameId(item.id_peminjaman, dp.id_peminjaman)) || {};
      const a = data.anggota.find(m => sameId(m.id_anggota, p.id_anggota)) || {};
      const eks = data.eksemplar.find(e => sameId(e.id_eksemplar, dp.id_eksemplar)) || {};
      const b = data.buku.find(bk => sameId(bk.id_buku, eks.id_buku)) || {};
      const pg = data.pengembalian.find(item => sameId(item.id_detail, dp.id_detail));
      const k = pg ? data.kerusakan.find(item => sameId(item.id_pengembalian, pg.id_pengembalian)) : null;
      return {
        ...dp,
        id_peminjaman: p.id_peminjaman,
        status_peminjaman: p.status_peminjaman || 'Dipinjam',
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
        id_buku: b.id_buku || null,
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

    if (lower.includes('count(*) as sisa') && lower.includes('where id_peminjaman = ?')) {
      const sisa = list.filter(item => sameId(item.id_peminjaman, params[0])).length;
      return [{ sisa }];
    }
    if (lower.includes('where e.id_buku = ?') && lower.includes('status_peminjaman in')) {
      return list.filter(item => {
        const p = data.peminjaman.find(pm => sameId(pm.id_peminjaman, item.id_peminjaman));
        return sameId(item.id_buku, params[0]) && p && (p.status_peminjaman === 'Dipinjam' || p.status_peminjaman === 'Terlambat');
      });
    }
    if (lower.includes('where id_eksemplar = ?') || lower.includes('where dp.id_eksemplar = ?')) {
      return list.filter(item => sameId(item.id_eksemplar, params[0]));
    }
    if (lower.includes('where dp.id_peminjaman = ?')) {
      let filtered = list.filter(item => sameId(item.id_peminjaman, params[0]));
      if (lower.includes('id_pengembalian is null')) {
        filtered = filtered.filter(item => !item.id_pengembalian);
      }
      return filtered;
    }
    if (lower.includes('where dp.id_detail = ?')) {
      return list.filter(item => sameId(item.id_detail, params[0]));
    }
    if (lower.includes('where p.id_anggota = ?') || lower.includes('where id_anggota = ?')) {
      let filtered = list.filter(item => sameId(item.id_anggota, params[0]));
      if (lower.includes('id_pengembalian is null')) {
        filtered = filtered.filter(item => !item.id_pengembalian);
      }
      return filtered;
    }
    return list;
  }

  // 18c. SELECT & INSERT pengembalian / kerusakan
  if (lower.includes('from pengembalian')) {
    let list = data.pengembalian.map(pg => {
      const dp = data.detail_peminjaman.find(d => sameId(d.id_detail, pg.id_detail)) || {};
      const p = data.peminjaman.find(item => sameId(item.id_peminjaman, dp.id_peminjaman)) || {};
      const a = data.anggota.find(m => sameId(m.id_anggota, p.id_anggota)) || {};
      const eks = data.eksemplar.find(e => sameId(e.id_eksemplar, dp.id_eksemplar)) || {};
      const b = data.buku.find(bk => sameId(bk.id_buku, eks.id_buku)) || {};
      const pt = data.petugas.find(item => sameId(item.id_petugas, pg.id_petugas)) || {};
      const k = data.kerusakan.find(item => sameId(item.id_pengembalian, pg.id_pengembalian));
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
    if (lower.includes('where p.id_anggota = ?')) {
      list = list.filter(pg => {
        const dp = data.detail_peminjaman.find(d => sameId(d.id_detail, pg.id_detail)) || {};
        const p = data.peminjaman.find(item => sameId(item.id_peminjaman, dp.id_peminjaman)) || {};
        return sameId(p.id_anggota, params[0]);
      });
    }
    return list;
  }

  if (lower.startsWith('insert into pengembalian')) {
    const newId = newUuid();
    const detailId = params[0];
    const idPetugas = params[1] || data.petugas[0].id_petugas;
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

    const dp = data.detail_peminjaman.find(d => sameId(d.id_detail, detailId));
    if (dp) {
      const p = data.peminjaman.find(item => sameId(item.id_peminjaman, dp.id_peminjaman));
      if (p) {
        p.status_peminjaman = 'Selesai';
        p.tanggal_kembali = tglKembali;
      }
    }
    return { insertId: newId, affectedRows: 1 };
  }

  if (lower.startsWith('insert into kerusakan')) {
    const newId = newUuid();
    data.kerusakan.unshift({
      id_kerusakan: newId,
      id_pengembalian: params[0],
      id_eksemplar: params[1],
      tingkat_kerusakan: params[2],
      deskripsi: params[3] || '',
      biaya_ganti: params[4] || 0,
      created_at: new Date()
    });
    return { insertId: newId, affectedRows: 1 };
  }

  // 17. SELECT notifikasi
  if (lower.includes('from notifikasi')) {
    let list = data.notifikasi.map(n => {
      const a = data.anggota.find(m => sameId(m.id_anggota, n.id_anggota));
      return {
        ...n,
        nama_anggota: a ? a.nama : 'Siswa',
        nomor_anggota: a ? a.nomor_anggota : '-',
        no_telepon: a ? a.no_telepon : '-'
      };
    });
    if (lower.includes('where id_anggota = ?')) {
      list = list.filter(n => sameId(n.id_anggota, params[0]));
    }
    return list;
  }

  // 18. SELECT peminjaman
  if (lower.includes('from peminjaman')) {
    let list = data.peminjaman.map(p => {
      const a = data.anggota.find(m => sameId(m.id_anggota, p.id_anggota));
      const dp = data.detail_peminjaman.find(d => sameId(d.id_peminjaman, p.id_peminjaman));
      const eks = dp ? data.eksemplar.find(e => sameId(e.id_eksemplar, dp.id_eksemplar)) : null;
      const b = eks ? data.buku.find(bk => sameId(bk.id_buku, eks.id_buku)) : null;
      const pt = data.petugas.find(item => sameId(item.id_petugas, p.id_petugas));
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
        nama_petugas: pt ? pt.nama : 'Nobertus Wadu Mola, S.Sos',
        total_item: dp ? 1 : 1
      };
    });

    if (lower.includes('where p.id_peminjaman = ?')) {
      return list.filter(p => sameId(p.id_peminjaman, params[0]));
    }
    if (lower.includes('where p.id_anggota = ?') || lower.includes('where id_anggota = ?')) {
      let filtered = list.filter(p => sameId(p.id_anggota, params[0]));
      if (lower.includes('id_pengembalian is null')) {
        filtered = filtered.filter(p => p.status_peminjaman === 'Dipinjam' && !p.tanggal_kembali);
      }
      return filtered;
    }
    return list;
  }

  // 19. SELECT & CRUD petugas
  if (lower.includes('from petugas')) {
    if (lower.includes('where username = ?')) {
      const u = params[0] ? String(params[0]).toLowerCase().trim() : '';
      return data.petugas.filter(p => p.username === u || (p.alias && p.alias.includes(u)));
    }
    if (lower.includes('where id_petugas = ?')) {
      return data.petugas.filter(p => sameId(p.id_petugas, params[0]));
    }
    if (lower.includes('where peran = ?')) {
      return data.petugas.filter(p => p.peran.toLowerCase() === String(params[0]).toLowerCase());
    }
    return data.petugas;
  }

  if (lower.includes('insert into petugas')) {
    const newId = newUuid();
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
    const targetId = params[params.length - 1];
    const p = data.petugas.find(pt => sameId(pt.id_petugas, targetId));
    if (p) {
      p.nama = params[0] || p.nama;
      p.peran = params[1] || p.peran;
      if (lower.includes('jabatan =')) p.jabatan = params[2] || p.jabatan;
      if (lower.includes('nip =')) p.nip = params[3] || p.nip;
      if (params.length >= 5 && params[4] && typeof params[4] === 'string' && params[4].startsWith('$2')) {
        p.password = params[4];
      }
    }
    return { affectedRows: p ? 1 : 0 };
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
    const newId = newUuid();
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
    const rec = data.pinjam_kelas.find(r => sameId(r.id_pinjam_kelas, params[0]));
    if (rec) {
      rec.status = 'Sudah Dikembalikan';
      rec.waktu_kembali = new Date();
    }
    return { affectedRows: rec ? 1 : 0 };
  }

  // 21. INSERT, UPDATE buku & eksemplar
  if (lower.includes('insert into buku')) {
    const newId = newUuid();
    let bObj = {
      id_buku: newId,
      isbn: params[0] || '',
      judul: params[1] || 'Buku Baru',
      pengarang: params[2] || '',
      tahun_terbit: params[3] || 2024,
      id_kategori: params[4] || data.kategori[0].id_kategori,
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
      bObj.jenis_koleksi = params[10] || 'Buku Cetak Fisik';
      bObj.link_ebook = params[11] || null;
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

  if (lower.includes('update eksemplar')) {
    const eksId = params[params.length - 1];
    const eks = data.eksemplar.find(e => sameId(e.id_eksemplar, eksId));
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
    return { affectedRows: eks ? 1 : 0 };
  }

  if (lower.includes('update buku')) {
    const bookId = params[params.length - 1];
    const b = data.buku.find(item => sameId(item.id_buku, bookId));
    if (b) {
      if (lower.includes('jumlah_tersedia = greatest(jumlah_tersedia - 1, 0)')) {
        b.jumlah_tersedia = Math.max((b.jumlah_tersedia !== undefined ? b.jumlah_tersedia : 4) - 1, 0);
        return { affectedRows: 1 };
      }
      if (lower.includes('jumlah_tersedia = jumlah_tersedia + 1')) {
        b.jumlah_tersedia = (b.jumlah_tersedia || 0) + 1;
        return { affectedRows: 1 };
      }
      if (lower.includes('jumlah_buku = jumlah_buku + ?')) {
        const addQty = parseInt(params[0], 10) || 0;
        b.jumlah_buku = (b.jumlah_buku || 0) + addQty;
        b.jumlah_tersedia = (b.jumlah_tersedia || 0) + addQty;
        return { affectedRows: 1 };
      }
      if (lower.includes('rating_rata_rata = ?')) {
        b.rating_rata_rata = params[0];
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
      b.id_kategori = params[4] !== undefined ? params[4] : b.id_kategori;
      if (params.length >= 7) {
        b.lokasi_rak = params[5] !== undefined ? params[5] : b.lokasi_rak;
        b.deskripsi = params[6] !== undefined ? params[6] : b.deskripsi;
      }
      if (params.length >= 8 && typeof params[params.length - 2] === 'string' && params[params.length - 2].startsWith('/uploads/')) {
        b.cover = params[params.length - 2];
      }
    }
    return { affectedRows: b ? 1 : 0 };
  }

  // Fallback generic
  return [];
}

module.exports = {
  data,
  executeMockQuery
};
