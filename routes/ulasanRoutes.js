const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { isAuthenticated, hasRole } = require('../middleware/auth');

// 1. Daftar Ulasan
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const reviews = await db.query(`
      SELECT u.*, b.id_buku, b.judul as judul_buku, b.cover, a.nama as nama_anggota, a.nomor_anggota
      FROM ulasan u
      JOIN buku b ON u.id_buku = b.id_buku
      JOIN anggota a ON u.id_anggota = a.id_anggota
      ORDER BY u.tanggal_ulasan DESC
    `);

    res.render('ulasan/index', {
      title: 'Ulasan & Rating Buku - SMA 5 Kupang',
      reviews
    });
  } catch (error) {
    console.error('Error load ulasan:', error);
    req.flash('error_msg', 'Gagal memuat ulasan buku.');
    res.redirect('/dashboard');
  }
});

// 2. Simpan Ulasan Baru (dari form internal atau portal)
router.post('/create', async (req, res) => {
  try {
    const { id_buku, id_anggota, rating, komentar } = req.body;

    if (!id_buku || !id_anggota || !rating) {
      req.flash('error_msg', 'Pilih buku, anggota, dan berikan bintang rating (1-5).');
      return res.redirect('back');
    }

    const starRating = parseInt(rating, 10);
    if (starRating < 1 || starRating > 5) {
      req.flash('error_msg', 'Rating harus antara 1 sampai 5 bintang.');
      return res.redirect('back');
    }

    await db.query(
      `INSERT INTO ulasan (id_buku, id_anggota, rating, komentar) VALUES (?, ?, ?, ?)`,
      [id_buku, id_anggota, starRating, komentar ? komentar.trim() : null]
    );

    // Hitung rata-rata rating baru untuk buku ini
    const resRating = await db.query(
      'SELECT AVG(rating) as avgRating FROM ulasan WHERE id_buku = ?',
      [id_buku]
    );
    const avgRating = (resRating && resRating[0]) ? (resRating[0].avgRating || (resRating[0][0] && resRating[0][0].avgRating) || 5) : 5;

    await db.query(
      'UPDATE buku SET rating_rata_rata = ? WHERE id_buku = ?',
      [parseFloat(avgRating).toFixed(2), id_buku]
    );

    req.flash('success_msg', 'Terima kasih! Ulasan dan rating Anda telah berhasil dikirim.');
    res.redirect('back');
  } catch (error) {
    console.error('Error simpan ulasan:', error);
    req.flash('error_msg', 'Gagal mengirim ulasan: ' + error.message);
    res.redirect('back');
  }
});

// 3. Hapus Ulasan (Moderasi oleh Admin)
router.post('/delete/:id', isAuthenticated, hasRole(['Admin', 'Kepala Perpustakaan']), async (req, res) => {
  try {
    const [review] = await db.query('SELECT id_buku FROM ulasan WHERE id_ulasan = ?', [req.params.id]);
    await db.query('DELETE FROM ulasan WHERE id_ulasan = ?', [req.params.id]);

    if (review) {
      // Hitung ulang rating
      const resRating = await db.query('SELECT COALESCE(AVG(rating), 0) as avgRating FROM ulasan WHERE id_buku = ?', [review.id_buku]);
      const avgRating = (resRating && resRating[0]) ? (resRating[0].avgRating || (resRating[0][0] && resRating[0][0].avgRating) || 5) : 5;
      await db.query('UPDATE buku SET rating_rata_rata = ? WHERE id_buku = ?', [parseFloat(avgRating).toFixed(2), review.id_buku]);
    }

    req.flash('success_msg', 'Ulasan berhasil dihapus.');
    res.redirect('/ulasan');
  } catch (error) {
    req.flash('error_msg', 'Gagal menghapus ulasan.');
    res.redirect('/ulasan');
  }
});

module.exports = router;
