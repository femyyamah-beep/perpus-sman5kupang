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


// 1. Halaman Panel Laporan
router.get('/', isAuthenticated, async (req, res) => {
  try {
    // Ambil log laporan terakhir yang pernah digenerate
    const pastReports = await db.query(`
      SELECT l.*, pt.nama as nama_petugas
      FROM laporan l
      LEFT JOIN petugas pt ON l.id_petugas = pt.id_petugas
      ORDER BY l.tanggal_dibuat DESC
      LIMIT 10
    `);

    // Tanggal default: awal bulan ini s/d hari ini
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);

    res.render('laporan/index', {
      title: 'Laporan & Rekapitulasi Perpustakaan - SMA 5 Kupang',
      pastReports,
      startDate: firstDay.toISOString().split('T')[0],
      endDate: today.toISOString().split('T')[0],
      daftarKelas: DAFTAR_KELAS
    });
  } catch (error) {
    console.error('Error load laporan:', error);
    req.flash('error_msg', 'Gagal memuat halaman laporan.');
    res.redirect('/dashboard');
  }
});

// 2. Generate & Cetak Laporan (Print View)
router.get('/cetak', isAuthenticated, async (req, res) => {
  try {
    const { jenis, tgl_mulai, tgl_selesai, kelas } = req.query;
    const id_petugas = req.session.user.id_petugas;

    let data = [];
    let reportTitle = 'Laporan Perpustakaan';

    if (jenis === 'peminjaman') {
      reportTitle = 'Laporan Transaksi Peminjaman Buku';
      data = await db.query(`
        SELECT p.*, a.nama as nama_anggota, a.nomor_anggota, pt.nama as nama_petugas,
               GROUP_CONCAT(b.judul SEPARATOR '; ') as judul_buku,
               GROUP_CONCAT(e.kode_eksemplar SEPARATOR '; ') as kode_eksemplar
        FROM peminjaman p
        JOIN anggota a ON p.id_anggota = a.id_anggota
        LEFT JOIN petugas pt ON p.id_petugas = pt.id_petugas
        JOIN detail_peminjaman dp ON p.id_peminjaman = dp.id_peminjaman
        JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
        JOIN buku b ON e.id_buku = b.id_buku
        WHERE p.tanggal_pinjam BETWEEN ? AND ?
        GROUP BY p.id_peminjaman
        ORDER BY p.tanggal_pinjam ASC
      `, [tgl_mulai, tgl_selesai]);
    } else if (jenis === 'paket_kelas') {
      reportTitle = 'Laporan Peminjaman Pelajaran (Paket Kelas)';
      let sql = 'SELECT * FROM pinjam_kelas WHERE 1=1';
      const params = [];
      if (tgl_mulai && tgl_selesai) {
        sql += ' AND tanggal BETWEEN ? AND ?';
        params.push(tgl_mulai, tgl_selesai);
      }
      if (kelas && kelas !== 'Semua') {
        sql += ' AND kelas = ?';
        params.push(kelas);
      }
      sql += ' ORDER BY tanggal ASC, jam_pinjam ASC, id_pinjam_kelas ASC';
      data = await db.query(sql, params);
    } else if (jenis === 'pengembalian') {
      reportTitle = 'Laporan Pengembalian Buku & Denda';
      data = await db.query(`
        SELECT pg.*, a.nama as nama_anggota, a.nomor_anggota, b.judul as judul_buku, e.kode_eksemplar,
               p.tanggal_pinjam, p.tanggal_jatuh_tempo
        FROM pengembalian pg
        JOIN detail_peminjaman dp ON pg.id_detail = dp.id_detail
        JOIN peminjaman p ON dp.id_peminjaman = p.id_peminjaman
        JOIN anggota a ON p.id_anggota = a.id_anggota
        JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
        JOIN buku b ON e.id_buku = b.id_buku
        WHERE pg.tanggal_kembali BETWEEN ? AND ?
        ORDER BY pg.tanggal_kembali ASC
      `, [tgl_mulai, tgl_selesai]);
    } else if (jenis === 'kerusakan') {
      reportTitle = 'Laporan Kerusakan & Penggantian Buku';
      data = await db.query(`
        SELECT k.*, b.judul as judul_buku, e.kode_eksemplar, pg.tanggal_kembali, a.nama as nama_anggota
        FROM kerusakan k
        JOIN eksemplar e ON k.id_eksemplar = e.id_eksemplar
        JOIN buku b ON e.id_buku = b.id_buku
        JOIN pengembalian pg ON k.id_pengembalian = pg.id_pengembalian
        JOIN detail_peminjaman dp ON pg.id_detail = dp.id_detail
        JOIN peminjaman p ON dp.id_peminjaman = p.id_peminjaman
        JOIN anggota a ON p.id_anggota = a.id_anggota
        WHERE pg.tanggal_kembali BETWEEN ? AND ?
        ORDER BY pg.tanggal_kembali ASC
      `, [tgl_mulai, tgl_selesai]);
    } else if (jenis === 'kunjungan') {
      reportTitle = 'Laporan Presensi Kunjungan Anggota';
      data = await db.query(`
        SELECT k.*, a.nama as nama_anggota, a.nomor_anggota
        FROM kunjungan k
        JOIN anggota a ON k.id_anggota = a.id_anggota
        WHERE DATE(k.waktu) BETWEEN ? AND ?
        ORDER BY k.waktu ASC
      `, [tgl_mulai, tgl_selesai]);
    } else if (jenis === 'buku') {
      reportTitle = 'Laporan Inventaris Buku & Eksemplar';
      data = await db.query(`
        SELECT b.*, k.nama_kategori,
               (SELECT COUNT(*) FROM eksemplar e WHERE e.id_buku = b.id_buku) as total_eksemplar,
               (SELECT COUNT(*) FROM eksemplar e WHERE e.id_buku = b.id_buku AND e.status_ketersediaan = 'Tersedia') as total_tersedia,
               (SELECT COUNT(*) FROM eksemplar e WHERE e.id_buku = b.id_buku AND e.status_ketersediaan = 'Dipinjam') as total_dipinjam
        FROM buku b
        LEFT JOIN kategori k ON b.id_kategori = k.id_kategori
        ORDER BY b.judul ASC
      `);
    }

    // Catat log laporan ke database
    await db.query(
      `INSERT INTO laporan (id_petugas, jenis_laporan, periode_awal, periode_akhir, keterangan)
       VALUES (?, ?, ?, ?, ?)`,
      [id_petugas, reportTitle, tgl_mulai || '2026-01-01', tgl_selesai || new Date().toISOString().split('T')[0], `Dibuat oleh ${req.session.user.nama}${kelas && kelas !== 'Semua' ? ' (Kelas ' + kelas + ')' : ''}`]
    );

    // Ambil info Kepala Perpustakaan
    const [kepala] = await db.query("SELECT * FROM petugas WHERE peran = 'Kepala Perpustakaan' LIMIT 1");

    res.render('laporan/cetak', {
      layout: false,
      title: reportTitle,
      reportTitle,
      jenis,
      tgl_mulai,
      tgl_selesai,
      kelas: (kelas && kelas !== 'Semua') ? kelas : '',
      data,
      kepalaNama: kepala ? kepala.nama : 'Laurensius H. Huler, S.Pd., MM',
      kepalaNip: kepala ? (kepala.nip || '196707121998011002') : '196707121998011002',
      petugasNama: req.session.user.nama
    });
  } catch (error) {
    console.error('Error cetak laporan:', error);
    req.flash('error_msg', 'Gagal menghasilkan laporan: ' + error.message);
    res.redirect('/laporan');
  }
});

module.exports = router;
