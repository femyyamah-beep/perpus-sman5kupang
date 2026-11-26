const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { isAuthenticated } = require('../middleware/auth');

// 1. Daftar Reservasi Buku
router.get('/', isAuthenticated, async (req, res) => {
  try {
    // 0. Auto-expire: batalkan antrean yang lewat dari batas toleransi pengambilan (2-3 hari)
    await db.query(
      "UPDATE reservasi SET status_reservasi = 'Kedaluwarsa (Batal)' WHERE status_reservasi = 'Siap Diambil' AND batas_pengambilan < CURDATE()"
    );

    const { status } = req.query;
    let sql = `
      SELECT r.*, a.nama as nama_anggota, a.nomor_anggota, a.no_telepon,
             b.judul as judul_buku, b.pengarang, b.jumlah_tersedia
      FROM reservasi r
      JOIN anggota a ON r.id_anggota = a.id_anggota
      JOIN buku b ON r.id_buku = b.id_buku
      WHERE 1=1
    `;
    const params = [];

    if (status) {
      sql += ' AND r.status_reservasi = ?';
      params.push(status);
    }

    sql += ' ORDER BY r.status_reservasi ASC, r.nomor_antrean ASC, r.tanggal_reservasi DESC';

    const reservations = await db.query(sql, params);
    const members = await db.query("SELECT id_anggota, nomor_anggota, nama FROM anggota WHERE status_keanggotaan = 'Aktif' ORDER BY nama ASC");
    const books = await db.query('SELECT id_buku, judul, pengarang, jumlah_tersedia FROM buku ORDER BY judul ASC');

    res.render('reservasi/index', {
      title: 'Antrean Reservasi Buku - SMA 5 Kupang',
      reservations,
      members,
      books,
      selectedStatus: status || ''
    });
  } catch (error) {
    console.error('Error load reservasi:', error);
    req.flash('error_msg', 'Gagal memuat daftar reservasi.');
    res.redirect('/dashboard');
  }
});

// 2. Tambah Reservasi Baru
router.post('/create', isAuthenticated, async (req, res) => {
  try {
    const { id_anggota, id_buku } = req.body;

    if (!id_anggota || !id_buku) {
      req.flash('error_msg', 'Pilih anggota dan judul buku yang ingin direservasi.');
      return res.redirect('/reservasi');
    }

    // Hitung nomor antrean berikutnya untuk buku ini
    const resAntrean = await db.query(
      "SELECT COALESCE(MAX(nomor_antrean), 0) as maxAntrean FROM reservasi WHERE id_buku = ? AND status_reservasi = 'Menunggu'",
      [id_buku]
    );
    const maxAntrean = (resAntrean && resAntrean[0]) ? (resAntrean[0].maxAntrean || (resAntrean[0][0] && resAntrean[0][0].maxAntrean) || 0) : 0;
    const antreanBaru = maxAntrean + 1;

    // Batas pengambilan default 3 hari setelah status siap
    const today = new Date();
    const batas = new Date();
    batas.setDate(today.getDate() + 3);

    await db.query(
      `INSERT INTO reservasi (id_anggota, id_buku, tanggal_reservasi, batas_pengambilan, nomor_antrean, status_reservasi)
       VALUES (?, ?, CURDATE(), ?, ?, 'Menunggu')`,
      [id_anggota, id_buku, batas.toISOString().split('T')[0], antreanBaru]
    );

    // Ambil judul buku untuk notifikasi
    const [buku] = await db.query('SELECT judul FROM buku WHERE id_buku = ?', [id_buku]);
    await db.query(
      `INSERT INTO notifikasi (id_anggota, jenis_notifikasi, pesan, status_kirim)
       VALUES (?, 'Pengajuan Reservasi', ?, 'Terkirim')`,
      [id_anggota, `Reservasi buku "${buku.judul}" berhasil diajukan dengan antrean ke-${antreanBaru}. Kami akan mengabari saat buku tersedia.`]
    );

    req.flash('success_msg', `Reservasi buku berhasil dicatat dengan antrean #${antreanBaru}!`);
    res.redirect('/reservasi');
  } catch (error) {
    console.error('Error simpan reservasi:', error);
    req.flash('error_msg', 'Gagal menambahkan reservasi.');
    res.redirect('/reservasi');
  }
});

// 3. Konfirmasi Jadi Peminjaman Langsung
router.post('/konfirmasi-pinjam/:id', isAuthenticated, async (req, res) => {
  try {
    const reservasiId = req.params.id;
    const [resv] = await db.query('SELECT * FROM reservasi WHERE id_reservasi = ?', [reservasiId]);

    if (!resv) {
      req.flash('error_msg', 'Data reservasi tidak ditemukan.');
      return res.redirect('/reservasi');
    }

    // Cari eksemplar buku yang tersedia
    const [eksemplar] = await db.query(
      "SELECT id_eksemplar FROM eksemplar WHERE id_buku = ? AND status_ketersediaan = 'Tersedia' LIMIT 1",
      [resv.id_buku]
    );

    if (!eksemplar) {
      req.flash('error_msg', 'Belum ada eksemplar fisik buku yang berstatus "Tersedia". Tunggu pengembalian buku terkait.');
      return res.redirect('/reservasi');
    }

    // Buat peminjaman (3 hari batas waktu)
    const id_petugas = req.session.user.id_petugas;
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 3); // Durasi pinjam resmi 3 hari kalender sesuai aturan SMAN 5 Kupang

    const loanResult = await db.query(
      `INSERT INTO peminjaman (id_anggota, id_petugas, tanggal_pinjam, tanggal_jatuh_tempo, status_peminjaman)
       VALUES (?, ?, CURDATE(), ?, 'Dipinjam')`,
      [resv.id_anggota, id_petugas, dueDate.toISOString().split('T')[0]]
    );
    const loanId = loanResult.insertId;

    await db.query(
      `INSERT INTO detail_peminjaman (id_peminjaman, id_eksemplar, kondisi_saat_pinjam) VALUES (?, ?, 'Baik')`,
      [loanId, eksemplar.id_eksemplar]
    );

    // Update status eksemplar & stok buku
    await db.query(`UPDATE eksemplar SET status_ketersediaan = 'Dipinjam' WHERE id_eksemplar = ?`, [eksemplar.id_eksemplar]);
    await db.query(`UPDATE buku SET jumlah_tersedia = GREATEST(jumlah_tersedia - 1, 0) WHERE id_buku = ?`, [resv.id_buku]);

    // Ubah status reservasi menjadi 'Selesai'
    await db.query(`UPDATE reservasi SET status_reservasi = 'Selesai (Diambil)' WHERE id_reservasi = ?`, [reservasiId]);

    req.flash('success_msg', 'Reservasi berhasil dikonversi menjadi transaksi Peminjaman!');
    res.redirect(`/sirkulasi/peminjaman/detail/${loanId}`);
  } catch (error) {
    console.error('Error konversi reservasi:', error);
    req.flash('error_msg', 'Gagal memproses konversi reservasi.');
    res.redirect('/reservasi');
  }
});

// 4. Batalkan Reservasi
router.post('/batalkan/:id', isAuthenticated, async (req, res) => {
  try {
    await db.query(`UPDATE reservasi SET status_reservasi = 'Dibatalkan' WHERE id_reservasi = ?`, [req.params.id]);
    req.flash('success_msg', 'Reservasi telah dibatalkan.');
    res.redirect('/reservasi');
  } catch (error) {
    req.flash('error_msg', 'Gagal membatalkan reservasi.');
    res.redirect('/reservasi');
  }
});

// Helper format nomor telepon ke 62
function formatWaPhone(phone) {
  if (!phone) return '';
  let clean = phone.replace(/[^0-9]/g, '');
  if (clean.startsWith('0')) {
    clean = '62' + clean.slice(1);
  } else if (!clean.startsWith('62')) {
    clean = '62' + clean;
  }
  return clean;
}


module.exports = router;
