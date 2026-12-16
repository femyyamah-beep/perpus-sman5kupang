const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { isAuthenticated } = require('../middleware/auth');

router.get('/', isAuthenticated, async (req, res) => {
  try {
    // 1. KPI Counts
    const resBuku = await db.query('SELECT COUNT(*) as totalBuku FROM buku');
    const totalBuku = (resBuku && resBuku[0]) ? (resBuku[0].totalBuku || (resBuku[0][0] && resBuku[0][0].totalBuku) || 0) : 0;

    const resEksemplar = await db.query('SELECT COUNT(*) as totalEksemplar FROM eksemplar');
    const totalEksemplar = (resEksemplar && resEksemplar[0]) ? (resEksemplar[0].totalEksemplar || (resEksemplar[0][0] && resEksemplar[0][0].totalEksemplar) || 0) : 0;

    const resAnggota = await db.query("SELECT COUNT(*) as totalAnggota FROM anggota WHERE status_keanggotaan = 'Aktif'");
    const totalAnggota = (resAnggota && resAnggota[0]) ? (resAnggota[0].totalAnggota || (resAnggota[0][0] && resAnggota[0][0].totalAnggota) || 0) : 0;

    const resPinjamAktif = await db.query("SELECT COUNT(*) as pinjamAktif FROM peminjaman WHERE status_peminjaman = 'Dipinjam'");
    const pinjamAktif = (resPinjamAktif && resPinjamAktif[0]) ? (resPinjamAktif[0].pinjamAktif || (resPinjamAktif[0][0] && resPinjamAktif[0][0].pinjamAktif) || 0) : 0;

    const resPinjamTerlambat = await db.query("SELECT COUNT(*) as pinjamTerlambat FROM peminjaman WHERE status_peminjaman = 'Dipinjam' AND tanggal_jatuh_tempo < CURDATE()");
    const pinjamTerlambat = (resPinjamTerlambat && resPinjamTerlambat[0]) ? (resPinjamTerlambat[0].pinjamTerlambat || (resPinjamTerlambat[0][0] && resPinjamTerlambat[0][0].pinjamTerlambat) || 0) : 0;

    const resKunjungan = await db.query('SELECT COUNT(*) as kunjunganHariIni FROM kunjungan WHERE DATE(waktu) = CURDATE()');
    const kunjunganHariIni = (resKunjungan && resKunjungan[0]) ? (resKunjungan[0].kunjunganHariIni || (resKunjungan[0][0] && resKunjungan[0][0].kunjunganHariIni) || 0) : 0;

    const resReservasi = await db.query("SELECT COUNT(*) as totalReservasi FROM reservasi WHERE status_reservasi IN ('Menunggu', 'Siap Diambil')");
    const totalReservasi = (resReservasi && resReservasi[0]) ? (resReservasi[0].totalReservasi || (resReservasi[0][0] && resReservasi[0][0].totalReservasi) || 0) : 0;

    const resKerusakan = await db.query('SELECT COUNT(*) as totalKerusakan FROM kerusakan');
    const totalKerusakan = (resKerusakan && resKerusakan[0]) ? (resKerusakan[0].totalKerusakan || (resKerusakan[0][0] && resKerusakan[0][0].totalKerusakan) || 0) : 0;

    // 2. Transaksi Peminjaman Terbaru (5 data)
    const pinjamTerbaru = await db.query(`
      SELECT p.id_peminjaman, p.tanggal_pinjam, p.tanggal_jatuh_tempo, p.status_peminjaman,
             a.nama as nama_anggota, a.nomor_anggota, a.no_telepon,
             b.judul as judul_buku, e.kode_eksemplar
      FROM peminjaman p
      JOIN anggota a ON p.id_anggota = a.id_anggota
      LEFT JOIN detail_peminjaman dp ON p.id_peminjaman = dp.id_peminjaman
      LEFT JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      LEFT JOIN buku b ON e.id_buku = b.id_buku
      ORDER BY p.created_at DESC, p.tanggal_pinjam DESC
      LIMIT 5
    `);

    // 3. Kunjungan Terbaru (5 data)
    const kunjunganTerbaru = await db.query(`
      SELECT k.id_kunjungan, k.waktu, k.keperluan, a.nama as nama_anggota, a.nomor_anggota
      FROM kunjungan k
      JOIN anggota a ON k.id_anggota = a.id_anggota
      ORDER BY k.waktu DESC
      LIMIT 5
    `);

    // 4. Buku Paling Populer (Top 5)
    const bukuPopuler = await db.query(`
      SELECT b.judul, b.pengarang, b.rating_rata_rata, COUNT(dp.id_detail) as total_dipinjam
      FROM buku b
      LEFT JOIN eksemplar e ON b.id_buku = e.id_buku
      LEFT JOIN detail_peminjaman dp ON e.id_eksemplar = dp.id_eksemplar
      GROUP BY b.id_buku
      ORDER BY total_dipinjam DESC, b.rating_rata_rata DESC
      LIMIT 5
    `);

    
    // 6. Audit Trail & Log Keamanan Akses
    const logsKeamanan = await db.query('SELECT * FROM audit_log ORDER BY waktu DESC LIMIT 5');
  
    // 5. Tren Peminjaman Bulanan (6 bulan terakhir)
    const monthlyStats = await db.query(`
      SELECT DATE_FORMAT(tanggal_pinjam, '%b %Y') as bulan, COUNT(*) as total
      FROM peminjaman
      WHERE tanggal_pinjam >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
      GROUP BY DATE_FORMAT(tanggal_pinjam, '%b %Y'), YEAR(tanggal_pinjam), MONTH(tanggal_pinjam)
      ORDER BY YEAR(tanggal_pinjam) ASC, MONTH(tanggal_pinjam) ASC
    `);

    
    // 7. Antrean Reservasi Masuk Terbaru
    const reservasiTerbaru = await db.query(`
      SELECT r.*, a.nama as nama_anggota, a.nomor_anggota, a.no_telepon,
             b.judul as judul_buku, b.pengarang, b.lokasi_rak, b.cover
      FROM reservasi r
      JOIN anggota a ON r.id_anggota = a.id_anggota
      JOIN buku b ON r.id_buku = b.id_buku
      ORDER BY r.created_at DESC, r.tanggal_reservasi DESC
      LIMIT 5
    `);

    res.render('dashboard/index', {
      title: 'Dashboard Utama - Perpustakaan SMA 5 Kupang',
      stats: {
        totalBuku,
        totalEksemplar,
        totalAnggota,
        pinjamAktif,
        pinjamTerlambat,
        kunjunganHariIni,
        totalReservasi,
        totalKerusakan
      },
      pinjamTerbaru,
      kunjunganTerbaru,
      bukuPopuler,
      monthlyLabels: monthlyStats.map(s => s.bulan),
      monthlyData: monthlyStats.map(s => s.total),
      logsKeamanan: logsKeamanan || [],
      reservasiTerbaru: reservasiTerbaru || []
    });
  } catch (error) {
    console.error('Error saat load dashboard:', error);
    res.render('dashboard/index', {
      title: 'Dashboard Utama',
      stats: {
        totalBuku: 0,
        totalEksemplar: 0,
        totalAnggota: 0,
        pinjamAktif: 0,
        pinjamTerlambat: 0,
        kunjunganHariIni: 0,
        totalReservasi: 0,
        totalKerusakan: 0
      },
      pinjamTerbaru: [],
      kunjunganTerbaru: [],
      bukuPopuler: [],
      monthlyLabels: [],
      monthlyData: [],
      reservasiTerbaru: [],
      logsKeamanan: []
    });
  }
});

module.exports = router;
