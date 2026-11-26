const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { isAuthenticated } = require('../middleware/auth');

// 1. Daftar Notifikasi
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const { status } = req.query;
    let sql = `
      SELECT n.*, a.nama as nama_anggota, a.nomor_anggota, a.no_telepon, a.email
      FROM notifikasi n
      JOIN anggota a ON n.id_anggota = a.id_anggota
      WHERE 1=1
    `;
    const params = [];

    if (status) {
      sql += ' AND n.status_kirim = ?';
      params.push(status);
    }

    sql += ' ORDER BY n.waktu_kirim DESC LIMIT 100';

    const notifications = await db.query(sql, params);

    res.render('notifikasi/index', {
      title: 'Pusat Notifikasi - SMA 5 Kupang',
      notifications,
      selectedStatus: status || ''
    });
  } catch (error) {
    console.error('Error load notifikasi:', error);
    req.flash('error_msg', 'Gagal memuat notifikasi.');
    res.redirect('/dashboard');
  }
});

// 2. Tandai Notifikasi Sebagai Dibaca
router.post('/mark-read/:id', isAuthenticated, async (req, res) => {
  try {
    await db.query("UPDATE notifikasi SET status_kirim = 'Dibaca' WHERE id_notifikasi = ?", [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Trigger Kirim Pengingat Jatuh Tempo Massal (Otomatis)
router.post('/trigger-reminders', isAuthenticated, async (req, res) => {
  try {
    // Cari peminjaman yang jatuh tempo besok atau sudah lewat hari ini
    const dueLoans = await db.query(`
      SELECT p.id_peminjaman, p.tanggal_jatuh_tempo, p.id_anggota, a.nama,
             GROUP_CONCAT(b.judul SEPARATOR ', ') as judul_buku
      FROM peminjaman p
      JOIN anggota a ON p.id_anggota = a.id_anggota
      JOIN detail_peminjaman dp ON p.id_peminjaman = dp.id_peminjaman
      JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      JOIN buku b ON e.id_buku = b.id_buku
      LEFT JOIN pengembalian pg ON dp.id_detail = pg.id_detail
      WHERE p.status_peminjaman = 'Dipinjam' AND pg.id_pengembalian IS NULL
        AND p.tanggal_jatuh_tempo <= DATE_ADD(CURDATE(), INTERVAL 1 DAY)
      GROUP BY p.id_peminjaman
    `);

    let sentCount = 0;
    for (const loan of dueLoans) {
      const pesan = `PENGINGAT: Buku "${loan.judul_buku}" yang Anda pinjam memiliki tanggal jatuh tempo pada ${new Date(loan.tanggal_jatuh_tempo).toLocaleDateString('id-ID')}. Segera kembalikan ke perpustakaan SMA 5 Kupang untuk menghindari denda keterlambatan.`;
      
      await db.query(
        `INSERT INTO notifikasi (id_anggota, jenis_notifikasi, pesan, status_kirim)
         VALUES (?, 'Pengingat Jatuh Tempo', ?, 'Terkirim')`,
        [loan.id_anggota, pesan]
      );
      sentCount++;
    }

    req.flash('success_msg', `Berhasil memicu pengingat untuk ${sentCount} peminjam yang mendekati atau melewati jatuh tempo.`);
    res.redirect('/notifikasi');
  } catch (error) {
    console.error('Error trigger pengingat:', error);
    req.flash('error_msg', 'Gagal mengirim pengingat.');
    res.redirect('/notifikasi');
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
