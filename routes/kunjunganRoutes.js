const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { isAuthenticated } = require('../middleware/auth');

// Daftar Kunjungan
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const { tanggal, search } = req.query;
    let sql = `
      SELECT k.*, a.nama as nama_anggota, a.nomor_anggota, a.email
      FROM kunjungan k
      JOIN anggota a ON k.id_anggota = a.id_anggota
      WHERE 1=1
    `;
    const params = [];

    if (tanggal) {
      sql += ' AND DATE(k.waktu) = ?';
      params.push(tanggal);
    }

    if (search) {
      sql += ' AND (a.nama LIKE ? OR a.nomor_anggota LIKE ? OR k.keperluan LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    sql += ' ORDER BY k.waktu DESC';

    const visits = await db.query(sql, params);
    const members = await db.query("SELECT id_anggota, nomor_anggota, nama FROM anggota WHERE status_keanggotaan = 'Aktif' ORDER BY nama ASC");

    // Statistik kunjungan
    const resHariIni = await db.query('SELECT COUNT(*) as hariIni FROM kunjungan WHERE DATE(waktu) = CURDATE()');
    const hariIni = (resHariIni && resHariIni[0]) ? (resHariIni[0].hariIni || (resHariIni[0][0] && resHariIni[0][0].hariIni) || 0) : 0;

    const resBulanIni = await db.query('SELECT COUNT(*) as bulanIni FROM kunjungan WHERE MONTH(waktu) = MONTH(CURDATE()) AND YEAR(waktu) = YEAR(CURDATE())');
    const bulanIni = (resBulanIni && resBulanIni[0]) ? (resBulanIni[0].bulanIni || (resBulanIni[0][0] && resBulanIni[0][0].bulanIni) || 0) : 0;

    res.render('kunjungan/index', {
      title: 'Presensi Kunjungan Perpustakaan - SMA 5 Kupang',
      visits,
      members,
      hariIni,
      bulanIni,
      selectedTanggal: tanggal || '',
      searchQuery: search || ''
    });
  } catch (error) {
    console.error('Error load kunjungan:', error);
    req.flash('error_msg', 'Gagal memuat data presensi kunjungan.');
    res.redirect('/dashboard');
  }
});

// Simpan Presensi Kunjungan Cepat
router.post('/create', isAuthenticated, async (req, res) => {
  try {
    const { id_anggota, keperluan } = req.body;

    if (!id_anggota || !keperluan) {
      req.flash('error_msg', 'Pilih anggota dan isi keperluan kunjungan.');
      return res.redirect('/kunjungan');
    }

    await db.query(
      `INSERT INTO kunjungan (id_anggota, keperluan) VALUES (?, ?)`,
      [id_anggota, keperluan.trim()]
    );

    req.flash('success_msg', 'Presensi kunjungan berhasil dicatat!');
    res.redirect('/kunjungan');
  } catch (error) {
    console.error('Error simpan presensi:', error);
    req.flash('error_msg', 'Gagal mencatat kunjungan.');
    res.redirect('/kunjungan');
  }
});

module.exports = router;
