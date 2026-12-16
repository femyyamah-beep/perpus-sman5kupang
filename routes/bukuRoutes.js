const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { isAuthenticated, hasRole } = require('../middleware/auth');

function getMapelCode(judul, kategori, namaKategori = '') {
  const isFiksi = String(kategori) === '2' || String(namaKategori).toLowerCase().includes('fiksi');
  if (isFiksi) return 'NVL';
  const j = String(judul || '').toLowerCase();
  if (j.includes('matematika')) return 'MAT';
  if (j.includes('fisika')) return 'FIS';
  if (j.includes('kimia')) return 'KIM';
  if (j.includes('biologi')) return 'BIO';
  if (j.includes('informatika') || j.includes('koding')) return 'INF';
  if (j.includes('bahasa indonesia')) return 'IND';
  if (j.includes('bahasa inggris')) return 'ING';
  if (j.includes('sejarah')) return 'SEJ';
  if (j.includes('geografi')) return 'GEO';
  if (j.includes('ekonomi')) return 'EKO';
  if (j.includes('sosiologi')) return 'SOS';
  if (j.includes('seni') || j.includes('musik') || j.includes('rupa')) return 'SBD';
  if (j.includes('pjok') || j.includes('jasmani')) return 'PJK';
  if (j.includes('islam')) return 'PAI';
  if (j.includes('katolik') || j.includes('kristen') || j.includes('agama')) return 'PAK';
  if (j.includes('pancasila') || j.includes('ppkn')) return 'PKN';
  return 'GEN';
}

function getTingkat(lokasi_rak, kategori, namaKategori = '') {
  const isFiksi = String(kategori) === '2' || String(namaKategori).toLowerCase().includes('fiksi') || String(lokasi_rak || '').toLowerCase().includes('fiksi');
  if (isFiksi) return 'FK';
  if (lokasi_rak && lokasi_rak.includes('X') && !lokasi_rak.includes('XI') && !lokasi_rak.includes('XII')) return 'X';
  if (lokasi_rak && lokasi_rak.includes('XI') && !lokasi_rak.includes('XII')) return 'XI';
  if (lokasi_rak && lokasi_rak.includes('XII')) return 'XII';
  return 'UM';
}

function generateSman5Code(bookId, judul, kategoriId, lokasiRak, tahunTerbit, copyIndex, namaKategori = '') {
  const mapel = getMapelCode(judul, kategoriId, namaKategori);
  const tingkat = getTingkat(lokasiRak, kategoriId, namaKategori);
  const tahun = tahunTerbit || new Date().getFullYear();
  const shortCode = String(bookId).replace(/-/g, '').slice(0, 6).toUpperCase().padStart(3, '0');
  const letter = String.fromCharCode(64 + copyIndex);
  return `SMAN5/${tahun}/${tingkat}/${mapel}/${shortCode}-${letter}`;
}

const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Setup upload cover buku
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, '../public/uploads/covers');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, 'cover-' + Date.now() + ext);
  }
});
const upload = multer({
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Hanya file gambar yang diperbolehkan!'));
    }
  }
});

// 1. Daftar Buku
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const { kategori, rak, search } = req.query;
    let sql = `
      SELECT b.*, k.nama_kategori,
             (SELECT COUNT(*) FROM eksemplar e WHERE e.id_buku = b.id_buku) as count_eksemplar,
             (SELECT COUNT(*) FROM eksemplar e WHERE e.id_buku = b.id_buku AND e.status_ketersediaan = 'Tersedia') as count_tersedia
      FROM buku b
      LEFT JOIN kategori k ON b.id_kategori = k.id_kategori
      WHERE 1=1
    `;
    const params = [];

    if (kategori) {
      sql += ' AND b.id_kategori = ?';
      params.push(kategori);
    }

    if (rak) {
      sql += ' AND b.lokasi_rak = ?';
      params.push(rak);
    }

    if (search) {
      sql += ' AND (b.judul LIKE ? OR b.pengarang LIKE ? OR b.isbn LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    sql += ' ORDER BY b.created_at DESC, b.judul ASC';

    const books = await db.query(sql, params);
    const kategoris = await db.query('SELECT * FROM kategori ORDER BY nama_kategori ASC');
    const raks = [
      'Rak Buku Kelas X',
      'Rak Buku Kelas XI',
      'Rak Buku Kelas XII',
      'Rak Fiksi'
    ];

    res.render('buku/index', {
      title: 'Katalog & Manajemen Buku - Perpustakaan SMA 5 Kupang',
      books,
      kategoris,
      raks,
      selectedKategori: kategori || '',
      selectedRak: rak || '',
      searchQuery: search || ''
    });
  } catch (error) {
    console.error('Error saat ambil buku:', error);
    req.flash('error_msg', 'Gagal memuat data buku.');
    res.redirect('/dashboard');
  }
});

// 2. Form Tambah Buku
router.get('/create', isAuthenticated, async (req, res) => {
  try {
    const kategoris = await db.query('SELECT * FROM kategori ORDER BY nama_kategori ASC');
    const raks = ['Rak Buku Kelas X', 'Rak Buku Kelas XI', 'Rak Buku Kelas XII', 'Rak Fiksi'];
    res.render('buku/create', {
      title: 'Tambah Buku Baru',
      kategoris,
      raks
    });
  } catch (error) {
    req.flash('error_msg', 'Gagal memuat form tambah buku.');
    res.redirect('/buku');
  }
});

// 3. Simpan Buku Baru
router.post('/create', isAuthenticated, upload.single('cover'), async (req, res) => {
  try {
    const { isbn, judul, pengarang, tahun_terbit, id_kategori, lokasi_rak, jumlah_buku, deskripsi, jenis_koleksi, link_ebook } = req.body;
    const coverPath = req.file ? `/uploads/covers/${req.file.filename}` : '/uploads/covers/default.png';
    const qty = parseInt(jumlah_buku, 10) || 1;

    const result = await db.query(
      `INSERT INTO buku (isbn, judul, pengarang, tahun_terbit, id_kategori, lokasi_rak, jumlah_buku, jumlah_tersedia, deskripsi, cover, jenis_koleksi, link_ebook)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [isbn, judul, pengarang, tahun_terbit || null, id_kategori || null, lokasi_rak || 'Rak Buku Kelas X', qty, qty, deskripsi || null, coverPath, jenis_koleksi || 'Buku Cetak Fisik', link_ebook || null]
    );

    const newBookId = result.insertId;
    const [katRow] = id_kategori ? await db.query('SELECT nama_kategori FROM kategori WHERE id_kategori = ?', [id_kategori]) : [];
    const katName = katRow ? katRow.nama_kategori : '';

    // Otomatis generate eksemplar fisik unik
    for (let i = 1; i <= qty; i++) {
      const kode = generateSman5Code(newBookId, judul, id_kategori, lokasi_rak, tahun_terbit, i, katName);
      await db.query(
        `INSERT INTO eksemplar (id_buku, kode_eksemplar, kondisi, status_ketersediaan) VALUES (?, ?, 'Baik', 'Tersedia')`,
        [newBookId, kode]
      );
    }

    req.flash('success_msg', `Buku "${judul}" berhasil ditambahkan beserta ${qty} eksemplar fisik!`);
    res.redirect(`/buku/detail/${newBookId}`);
  } catch (error) {
    console.error('Error simpan buku:', error);
    req.flash('error_msg', 'Gagal menambahkan buku baru: ' + error.message);
    res.redirect('/buku/create');
  }
});

// 4. Detail Buku & Manajemen Eksemplar
router.get('/detail/:id', isAuthenticated, async (req, res) => {
  try {
    const bookId = req.params.id;
    const [books] = await db.query(`
      SELECT b.*, k.nama_kategori 
      FROM buku b 
      LEFT JOIN kategori k ON b.id_kategori = k.id_kategori 
      WHERE b.id_buku = ?
    `, [bookId]);

    if (!books) {
      req.flash('error_msg', 'Buku tidak ditemukan.');
      return res.redirect('/buku');
    }

    // Eksemplar buku
    const eksemplars = await db.query(`
      SELECT e.*, 
        (SELECT p.id_peminjaman 
         FROM detail_peminjaman dp 
         JOIN peminjaman p ON dp.id_peminjaman = p.id_peminjaman 
         WHERE dp.id_eksemplar = e.id_eksemplar AND p.status_peminjaman = 'Dipinjam' 
         LIMIT 1) as current_loan_id
      FROM eksemplar e 
      WHERE e.id_buku = ? 
      ORDER BY e.kode_eksemplar ASC
    `, [bookId]);

    // Ulasan buku
    const ulasans = await db.query(`
      SELECT u.*, a.nama as nama_anggota, a.nomor_anggota
      FROM ulasan u
      JOIN anggota a ON u.id_anggota = a.id_anggota
      WHERE u.id_buku = ?
      ORDER BY u.tanggal_ulasan DESC
    `, [bookId]);

    res.render('buku/detail', {
      title: `Detail Buku - ${books.judul}`,
      book: books,
      eksemplars,
      ulasans
    });
  } catch (error) {
    console.error('Error detail buku:', error);
    req.flash('error_msg', 'Gagal memuat detail buku.');
    res.redirect('/buku');
  }
});

// 5. Form Edit Buku
router.get('/edit/:id', isAuthenticated, async (req, res) => {
  try {
    const [book] = await db.query('SELECT * FROM buku WHERE id_buku = ?', [req.params.id]);
    if (!book) {
      req.flash('error_msg', 'Buku tidak ditemukan.');
      return res.redirect('/buku');
    }
    const kategoris = await db.query('SELECT * FROM kategori ORDER BY nama_kategori ASC');
    const raks = ['Rak Buku Kelas X', 'Rak Buku Kelas XI', 'Rak Buku Kelas XII', 'Rak Fiksi'];

    res.render('buku/edit', {
      title: `Edit Buku - ${book.judul}`,
      book,
      kategoris,
      raks
    });
  } catch (error) {
    req.flash('error_msg', 'Gagal memuat data buku.');
    res.redirect('/buku');
  }
});

// 6. Simpan Perubahan Buku
router.post('/edit/:id', isAuthenticated, upload.single('cover'), async (req, res) => {
  try {
    const bookId = req.params.id;
    const { isbn, judul, pengarang, tahun_terbit, id_kategori, lokasi_rak, deskripsi, jenis_koleksi, link_ebook } = req.body;

    let updateSql = `
      UPDATE buku 
      SET isbn = ?, judul = ?, pengarang = ?, tahun_terbit = ?, id_kategori = ?, lokasi_rak = ?, deskripsi = ?, jenis_koleksi = ?, link_ebook = ?
    `;
    const params = [isbn, judul, pengarang, tahun_terbit || null, id_kategori || null, lokasi_rak || null, deskripsi || null, jenis_koleksi || 'Buku Cetak Fisik', link_ebook || null];

    if (req.file) {
      updateSql += ', cover = ?';
      params.push(`/uploads/covers/${req.file.filename}`);
    }

    updateSql += ' WHERE id_buku = ?';
    params.push(bookId);

    await db.query(updateSql, params);

    req.flash('success_msg', 'Data buku berhasil diperbarui.');
    res.redirect(`/buku/detail/${bookId}`);
  } catch (error) {
    console.error('Error update buku:', error);
    req.flash('error_msg', 'Gagal memperbarui buku.');
    res.redirect(`/buku/edit/${req.params.id}`);
  }
});

// 7. Tambah Eksemplar Ekstra ke Buku
router.post('/detail/:id/add-eksemplar', isAuthenticated, async (req, res) => {
  try {
    const bookId = req.params.id;
    const { jumlah } = req.body;
    const qty = parseInt(jumlah, 10) || 1;

    // Ambil total eksemplar yang sudah ada
    const resTotal = await db.query('SELECT COUNT(*) as total FROM eksemplar WHERE id_buku = ?', [bookId]);
    const total = (resTotal && resTotal[0]) ? (resTotal[0].total || (resTotal[0][0] && resTotal[0][0].total) || 0) : 0;

    const [currentB] = await db.query('SELECT b.*, k.nama_kategori FROM buku b LEFT JOIN kategori k ON b.id_kategori = k.id_kategori WHERE b.id_buku = ?', [bookId]);
    for (let i = 1; i <= qty; i++) {
      const nextIndex = total + i;
      const kode = generateSman5Code(bookId, currentB ? currentB.judul : '', currentB ? currentB.id_kategori : '', currentB ? currentB.lokasi_rak : '', currentB ? currentB.tahun_terbit : 2024, nextIndex, currentB ? currentB.nama_kategori : '');
      await db.query(
        `INSERT INTO eksemplar (id_buku, kode_eksemplar, kondisi, status_ketersediaan) VALUES (?, ?, 'Baik', 'Tersedia')`,
        [bookId, kode]
      );
    }

    // Update jumlah buku & tersedia
    await db.query(`UPDATE buku SET jumlah_buku = jumlah_buku + ?, jumlah_tersedia = jumlah_tersedia + ? WHERE id_buku = ?`, [qty, qty, bookId]);

    req.flash('success_msg', `Berhasil menambahkan ${qty} eksemplar fisik baru.`);
    res.redirect(`/buku/detail/${bookId}`);
  } catch (error) {
    console.error('Error tambah eksemplar:', error);
    req.flash('error_msg', 'Gagal menambah eksemplar.');
    res.redirect(`/buku/detail/${req.params.id}`);
  }
});

// 8. Update Kondisi Eksemplar
router.post('/eksemplar/:id/update-kondisi', isAuthenticated, async (req, res) => {
  try {
    const eksemplarId = req.params.id;
    const { kondisi, status_ketersediaan, id_buku } = req.body;

    await db.query(
      `UPDATE eksemplar SET kondisi = ?, status_ketersediaan = ? WHERE id_eksemplar = ?`,
      [kondisi, status_ketersediaan, eksemplarId]
    );

    // Update hitungan ketersediaan buku
    const resTersedia = await db.query(
      "SELECT COUNT(*) as tersedia FROM eksemplar WHERE id_buku = ? AND status_ketersediaan = 'Tersedia'",
      [id_buku]
    );
    const tersedia = (resTersedia && resTersedia[0]) ? (resTersedia[0].tersedia || (resTersedia[0][0] && resTersedia[0][0].tersedia) || 0) : 0;
    await db.query('UPDATE buku SET jumlah_tersedia = ? WHERE id_buku = ?', [tersedia, id_buku]);

    req.flash('success_msg', 'Kondisi eksemplar berhasil diperbarui.');
    res.redirect(`/buku/detail/${id_buku}`);
  } catch (error) {
    console.error('Error update eksemplar:', error);
    req.flash('error_msg', 'Gagal memperbarui eksemplar.');
    res.redirect('back');
  }
});

// Helper hapus buku beserta relasi riwayat yang sudah selesai, sambil memblokir jika masih dipinjam aktif
async function deleteBookSafely(bookId) {
  const activeCopyRows = await db.query(
    `SELECT id_eksemplar FROM eksemplar WHERE id_buku = ? AND status_ketersediaan = 'Dipinjam'`,
    [bookId]
  );
  if (activeCopyRows && activeCopyRows.length > 0) {
    return { blocked: true, reason: 'Masih ada eksemplar buku ini yang berstatus Dipinjam.' };
  }

  const activeLoanRows = await db.query(
    `SELECT dp.id_detail
     FROM detail_peminjaman dp
     JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
     JOIN peminjaman p ON dp.id_peminjaman = p.id_peminjaman
     WHERE e.id_buku = ? AND p.status_peminjaman IN ('Dipinjam', 'Terlambat')`,
    [bookId]
  );
  if (activeLoanRows && activeLoanRows.length > 0) {
    return { blocked: true, reason: 'Buku ini masih terkait dengan transaksi peminjaman aktif.' };
  }

  // Bersihkan riwayat yang sudah selesai agar ON DELETE RESTRICT di MySQL lama tidak menggagalkan penghapusan
  const copies = await db.query('SELECT id_eksemplar FROM eksemplar WHERE id_buku = ?', [bookId]);
  const touchedLoanIds = new Set();

  for (const copy of (copies || [])) {
    const eksId = copy.id_eksemplar;
    await db.query('DELETE FROM kerusakan WHERE id_eksemplar = ?', [eksId]);
    const details = await db.query('SELECT id_detail, id_peminjaman FROM detail_peminjaman WHERE id_eksemplar = ?', [eksId]);
    for (const det of (details || [])) {
      if (det.id_detail) {
        await db.query('DELETE FROM pengembalian WHERE id_detail = ?', [det.id_detail]);
      }
      if (det.id_peminjaman) {
        touchedLoanIds.add(det.id_peminjaman);
      }
    }
    await db.query('DELETE FROM detail_peminjaman WHERE id_eksemplar = ?', [eksId]);
  }

  for (const loanId of touchedLoanIds) {
    const [countRow] = await db.query('SELECT COUNT(*) as sisa FROM detail_peminjaman WHERE id_peminjaman = ?', [loanId]);
    const sisa = countRow ? (countRow.sisa ?? (countRow[0] && countRow[0].sisa) ?? 0) : 0;
    if (Number(sisa) === 0) {
      await db.query('DELETE FROM peminjaman WHERE id_peminjaman = ?', [loanId]);
    }
  }

  await db.query('DELETE FROM reservasi WHERE id_buku = ?', [bookId]);
  await db.query('DELETE FROM ulasan WHERE id_buku = ?', [bookId]);
  await db.query('DELETE FROM eksemplar WHERE id_buku = ?', [bookId]);
  await db.query('DELETE FROM buku WHERE id_buku = ?', [bookId]);

  return { blocked: false };
}

// 9. Hapus Buku
router.post('/delete/:id', isAuthenticated, hasRole(['Admin']), async (req, res) => {
  try {
    const outcome = await deleteBookSafely(req.params.id);
    if (outcome.blocked) {
      req.flash('error_msg', `Gagal menghapus buku: ${outcome.reason} Kembalikan buku terlebih dahulu.`);
      return res.redirect('/buku');
    }
    req.flash('success_msg', 'Buku berhasil dihapus beserta seluruh eksemplarnya.');
    res.redirect('/buku');
  } catch (error) {
    console.error('Error hapus buku:', error);
    req.flash('error_msg', 'Gagal menghapus buku: ' + (error.message || 'Buku masih terkait dengan data lain.'));
    res.redirect('/buku');
  }
});

// 10. Manajemen Kategori
router.get('/kategori', isAuthenticated, async (req, res) => {
  try {
    const kategoris = await db.query(`
      SELECT k.*, COUNT(b.id_buku) as total_buku
      FROM kategori k
      LEFT JOIN buku b ON k.id_kategori = b.id_kategori
      GROUP BY k.id_kategori
      ORDER BY k.nama_kategori ASC
    `);
    res.render('kategori/index', {
      title: 'Manajemen Kategori Buku',
      kategoris
    });
  } catch (error) {
    req.flash('error_msg', 'Gagal memuat kategori.');
    res.redirect('/buku');
  }
});

router.post('/kategori/create', isAuthenticated, async (req, res) => {
  try {
    const { nama_kategori } = req.body;
    if (!nama_kategori) {
      req.flash('error_msg', 'Nama kategori tidak boleh kosong.');
      return res.redirect('/buku/kategori');
    }
    await db.query('INSERT INTO kategori (nama_kategori) VALUES (?)', [nama_kategori.trim()]);
    req.flash('success_msg', `Kategori "${nama_kategori}" berhasil ditambahkan.`);
    res.redirect('/buku/kategori');
  } catch (error) {
    req.flash('error_msg', 'Gagal menambah kategori atau nama kategori sudah ada.');
    res.redirect('/buku/kategori');
  }
});

router.post('/kategori/edit/:id', isAuthenticated, async (req, res) => {
  try {
    const { nama_kategori } = req.body;
    await db.query('UPDATE kategori SET nama_kategori = ? WHERE id_kategori = ?', [nama_kategori.trim(), req.params.id]);
    req.flash('success_msg', 'Kategori berhasil diperbarui.');
    res.redirect('/buku/kategori');
  } catch (error) {
    req.flash('error_msg', 'Gagal mengubah kategori.');
    res.redirect('/buku/kategori');
  }
});

router.post('/kategori/delete/:id', isAuthenticated, hasRole(['Admin']), async (req, res) => {
  try {
    await db.query('DELETE FROM kategori WHERE id_kategori = ?', [req.params.id]);
    req.flash('success_msg', 'Kategori berhasil dihapus.');
    res.redirect('/buku/kategori');
  } catch (error) {
    req.flash('error_msg', 'Gagal menghapus kategori.');
    res.redirect('/buku/kategori');
  }
});


// 10. Pembaca E-Book Digital Mandiri (In-App Digital Reader SMAN 5 Kupang)
router.get('/baca/:id', isAuthenticated, async (req, res) => {
  try {
    const bookId = req.params.id;
    const [book] = await db.query('SELECT b.*, k.nama_kategori FROM buku b LEFT JOIN kategori k ON b.id_kategori = k.id_kategori WHERE b.id_buku = ?', [bookId]);
    if (!book) {
      req.flash('error_msg', 'Buku tidak ditemukan.');
      return res.redirect('/buku');
    }
    res.render('buku/reader', {
      layout: false,
      title: `E-Book Reader - ${book.judul}`,
      book,
      backUrl: `/buku/detail/${book.id_buku}`
    });
  } catch (error) {
    console.error('Error load reader:', error);
    res.redirect('/buku');
  }
});

module.exports = router;
