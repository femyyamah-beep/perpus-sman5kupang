const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { isAuthenticated } = require('../middleware/auth');

// Daftar kelas resmi SMAN 5 Kupang
const DAFTAR_KELAS = [
  'X-A', 'X-B', 'X-C', 'X-D', 'X-E', 'X-F', 'X-G', 'X-H', 'X-I', 'X-J', 'X-K', 'X-L',
  'XI-A', 'XI-B', 'XI-C', 'XI-D', 'XI-E', 'XI-F', 'XI-G', 'XI-H', 'XI-I', 'XI-J', 'XI-K', 'XI-L',
  'XII-A', 'XII-B', 'XII-C', 'XII-D', 'XII-E', 'XII-F', 'XII-G', 'XII-H', 'XII-I', 'XII-J', 'XII-K', 'XII-L'
];

// Daftar Guru Mapel resmi SMAN 5 Kupang dengan Gelar Akademik
const DAFTAR_GURU = [
  'Jumirda Snae (Sejarah)',
  'Mathias Yosef Atok Milas (Biologi)',
  'Johana Martina Teluguna (Kimia)',
  'Devi Andriya Ningsih (Matematika)',
  'Irfan Efendi (PPKn)',
  'Helena Molo (Agama Katolik)',
  'Elisabeth Norlin Retu (PJOK)',
  'Justinus Berek (PPKn)',
  'Aprimandini Rachman (Ekonomi)',
  'Esther Magho (Sosiologi)',
  'Flurida Magdalena Kana (Geografi)',
  'Febriana Mogi (Seni Budaya / SBD)',
  'Maria Xavier Apriliany Iju (Kimia)',
  'Adeledy Alberthina Pada (Bahasa Inggris)',
  'Afra Felisima Bupu Fao (Bahasa Indonesia)',
  'Agustinus Higa Huki (Fisika)',
  'Bertha Rosalina Sulabessie (Matematika)'
];

// 1. Tampilkan Halaman Daftar Peminjaman Paket Kelas
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const { tanggal, kelas, status, search } = req.query;

    let sql = 'SELECT * FROM pinjam_kelas WHERE 1=1';
    const params = [];

    if (tanggal) {
      sql += ' AND tanggal = ?';
      params.push(tanggal);
    }
    if (kelas) {
      sql += ' AND kelas = ?';
      params.push(kelas);
    }
    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    if (search) {
      sql += ' AND (nama_murid LIKE ? OR judul_buku LIKE ? OR nama_guru LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    sql += ' ORDER BY tanggal DESC, id_pinjam_kelas DESC';

    const records = await db.query(sql, params);

    // Ambil daftar buku pelajaran untuk pilihan dropdown
    const books = await db.query('SELECT id_buku, judul, pengarang, lokasi_rak FROM buku ORDER BY judul ASC');

    // Hitung KPI Statistik
    let bukuDiKelas = 0;
    let kelasAktif = 0;
    let selesaiHariIni = 0;

    const todayStr = new Date().toISOString().split('T')[0];

    (records || []).forEach(r => {
      if (r.status === 'Sedang Dipinjam di Kelas') {
        bukuDiKelas += (parseInt(r.jumlah, 10) || 0);
        kelasAktif++;
      }
      const recordDate = (r.tanggal instanceof Date) ? r.tanggal.toISOString().split('T')[0] : String(r.tanggal || '').split('T')[0];
      if (r.status === 'Sudah Dikembalikan' && recordDate === todayStr) {
        selesaiHariIni++;
      }
    });

    res.render('peminjaman_kelas/index', {
      title: 'Buku Peminjaman Pelajaran (Paket Kelas) - SMAN 5 Kupang',
      records: records || [],
      daftarKelas: DAFTAR_KELAS,
      daftarGuru: DAFTAR_GURU,
      books: books || [],
      selectedTanggal: tanggal || '',
      selectedKelas: kelas || '',
      selectedStatus: status || '',
      searchQuery: search || '',
      stats: {
        bukuDiKelas,
        kelasAktif,
        selesaiHariIni,
        totalTransaksi: (records || []).length
      }
    });
  } catch (error) {
    console.error('Error load pinjam kelas:', error);
    req.flash('error_msg', 'Gagal memuat data peminjaman paket kelas.');
    res.redirect('/dashboard');
  }
});

// 2. Simpan Transaksi Peminjaman Paket Kelas Baru
router.post('/create', isAuthenticated, async (req, res) => {
  try {
    const { tanggal, jam_pinjam, nama_murid, kelas, judul_buku, nama_guru, jumlah, catatan } = req.body;

    if (!nama_murid || !kelas || !judul_buku || !nama_guru || !jumlah) {
      req.flash('error_msg', 'Mohon lengkapi Nama Murid, Kelas, Judul Buku, Guru Pengajar, dan Jumlah Buku.');
      return res.redirect('/sirkulasi/paket-kelas');
    }

    const tglPinjam = tanggal || new Date().toISOString().split('T')[0];
    const now = new Date();
    const jam = jam_pinjam || `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    await db.query(
      `INSERT INTO pinjam_kelas (tanggal, jam_pinjam, nama_murid, kelas, judul_buku, nama_guru, jumlah, status, catatan)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'Sedang Dipinjam di Kelas', ?)`,
      [tglPinjam, jam, nama_murid.trim(), kelas, judul_buku.trim(), nama_guru.trim(), parseInt(jumlah, 10), catatan ? catatan.trim() : '']
    );

    req.flash('success_msg', `Berhasil mencatat peminjaman paket kelas ${kelas} (${jumlah} buku "${judul_buku}") untuk mapel ${nama_guru}!`);
    res.redirect('/sirkulasi/paket-kelas');
  } catch (error) {
    console.error('Error simpan pinjam kelas:', error);
    req.flash('error_msg', 'Gagal menyimpan transaksi: ' + error.message);
    res.redirect('/sirkulasi/paket-kelas');
  }
});

// 3. Konfirmasi Pengembalian Buku Paket Kelas (1-Klik)

// 3.5 Pengembalian Massal Rombel Kelas (Batch Return - Antisipasi Penumpukan Jam Pulang/Istirahat)
router.post('/batch-kembali', isAuthenticated, async (req, res) => {
  try {
    let { ids } = req.body;
    if (!ids) {
      req.flash('error_msg', 'Pilih minimal satu kelas yang mengembalikan buku.');
      return res.redirect('/sirkulasi/paket-kelas');
    }
    if (!Array.isArray(ids)) {
      ids = [ids];
    }

    const namaPetugas = (req.session.user && req.session.user.nama) || 'Petugas Sirkulasi';

    for (const id of ids) {
      await db.query(
        "UPDATE pinjam_kelas SET status = 'Sudah Dikembalikan', waktu_kembali = NOW() WHERE id_pinjam_kelas = ?",
        [id]
      );
    }

    req.flash('success_msg', `? Berhasil! Sebanyak ${ids.length} rombel kelas berhasil dikonfirmasi KEMBALI LENGKAP serentak oleh ${namaPetugas}.`);
    res.redirect('/sirkulasi/paket-kelas');
  } catch (error) {
    console.error('Error batch kembali:', error);
    req.flash('error_msg', 'Gagal memproses pengembalian massal: ' + error.message);
    res.redirect('/sirkulasi/paket-kelas');
  }
});

router.post('/kembali/:id', isAuthenticated, async (req, res) => {
  try {
    const id = req.params.id;
    const nowStr = new Date().toLocaleString('id-ID');

    await db.query(
      `UPDATE pinjam_kelas SET status = 'Sudah Dikembalikan', waktu_kembali = NOW() WHERE id_pinjam_kelas = ?`,
      [id]
    );

    req.flash('success_msg', 'Buku paket kelas berhasil dikonfirmasi KEMBALI LENGKAP!');
    res.redirect('/sirkulasi/paket-kelas');
  } catch (error) {
    console.error('Error konfirmasi kembali:', error);
    req.flash('error_msg', 'Gagal mengonfirmasi pengembalian: ' + error.message);
    res.redirect('/sirkulasi/paket-kelas');
  }
});

// 4. Hapus Catatan Peminjaman Kelas
router.post('/delete/:id', isAuthenticated, async (req, res) => {
  try {
    await db.query('DELETE FROM pinjam_kelas WHERE id_pinjam_kelas = ?', [req.params.id]);
    req.flash('success_msg', 'Catatan peminjaman kelas berhasil dihapus.');
    res.redirect('/sirkulasi/paket-kelas');
  } catch (error) {
    console.error('Error hapus pinjam kelas:', error);
    req.flash('error_msg', 'Gagal menghapus data.');
    res.redirect('/sirkulasi/paket-kelas');
  }
});

// 5. Cetak Lembar Peminjaman Pelajaran Kelas (Kop Surat Resmi SMAN 5 Kupang)
router.get('/cetak', isAuthenticated, async (req, res) => {
  try {
    const { tanggal, kelas } = req.query;
    let sql = 'SELECT * FROM pinjam_kelas WHERE 1=1';
    const params = [];

    if (tanggal) {
      sql += ' AND tanggal = ?';
      params.push(tanggal);
    }
    if (kelas) {
      sql += ' AND kelas = ?';
      params.push(kelas);
    }

    sql += ' ORDER BY tanggal DESC, jam_pinjam ASC, id_pinjam_kelas ASC';

    const records = await db.query(sql, params);

    res.render('peminjaman_kelas/cetak', {
      title: 'Cetak Buku Catatan Peminjaman Buku Pelajaran Kelas - SMAN 5 Kupang',
      records: records || [],
      filterTanggal: tanggal || '',
      filterKelas: kelas || '',
      petugasAktif: req.session.user || { nama: 'Petugas Perpustakaan' }
    });
  } catch (error) {
    console.error('Error cetak pinjam kelas:', error);
    req.flash('error_msg', 'Gagal memuat halaman cetak.');
    res.redirect('/sirkulasi/paket-kelas');
  }
});

module.exports = router;
