const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { isAuthenticated } = require('../middleware/auth');

// 1. Daftar Peminjaman
router.get('/peminjaman', isAuthenticated, async (req, res) => {
  try {
    const { status, search } = req.query;
    let sql = `
      SELECT p.*, a.nama as nama_anggota, a.nomor_anggota, a.no_telepon, a.email, pt.nama as nama_petugas,
             COUNT(dp.id_detail) as total_item,
             GROUP_CONCAT(b.judul SEPARATOR ', ') as daftar_buku,
             GROUP_CONCAT(e.kode_eksemplar SEPARATOR ', ') as daftar_kode
      FROM peminjaman p
      JOIN anggota a ON p.id_anggota = a.id_anggota
      LEFT JOIN petugas pt ON p.id_petugas = pt.id_petugas
      LEFT JOIN detail_peminjaman dp ON p.id_peminjaman = dp.id_peminjaman
      LEFT JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      LEFT JOIN buku b ON e.id_buku = b.id_buku
      WHERE 1=1
    `;
    const params = [];

    if (status) {
      sql += ' AND p.status_peminjaman = ?';
      params.push(status);
    }

    if (search) {
      sql += ' AND (a.nama LIKE ? OR a.nomor_anggota LIKE ? OR b.judul LIKE ? OR e.kode_eksemplar LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
    }

    sql += ' GROUP BY p.id_peminjaman ORDER BY p.created_at DESC, p.tanggal_pinjam DESC';

    const loans = await db.query(sql, params);

    res.render('peminjaman/index', {
      title: 'Sirkulasi Peminjaman Buku',
      loans,
      selectedStatus: status || '',
      searchQuery: search || ''
    });
  } catch (error) {
    console.error('Error sirkulasi peminjaman:', error);
    req.flash('error_msg', 'Gagal memuat data peminjaman.');
    res.redirect('/dashboard');
  }
});

// 2. Form Peminjaman Baru
router.get('/peminjaman/create', isAuthenticated, async (req, res) => {
  try {
    // Ambil anggota aktif
    const members = await db.query("SELECT id_anggota, nomor_anggota, nama, nisn, status_keanggotaan, flag_kerusakan, keterangan_tanggungan FROM anggota ORDER BY status_keanggotaan ASC, nama ASC");
    
    // Ambil eksemplar yang tersedia
    const availableCopies = await db.query(`
      SELECT e.id_eksemplar, e.kode_eksemplar, e.kondisi, b.id_buku, b.judul, b.pengarang, b.lokasi_rak, b.cover
      FROM eksemplar e
      JOIN buku b ON e.id_buku = b.id_buku
      WHERE e.status_ketersediaan = 'Tersedia'
      ORDER BY b.judul ASC, e.kode_eksemplar ASC
    `);

    // Tanggal default pinjam & jatuh tempo (3 hari sesuai aturan SMAN 5 Kupang)
    const today = new Date();
    const dueDate = new Date();
    dueDate.setDate(today.getDate() + 3);

    res.render('peminjaman/create', {
      title: 'Transaksi Peminjaman Baru',
      members,
      availableCopies,
      today: today.toISOString().split('T')[0],
      dueDate: dueDate.toISOString().split('T')[0]
    });
  } catch (error) {
    console.error('Error form peminjaman:', error);
    req.flash('error_msg', 'Gagal memuat form peminjaman.');
    res.redirect('/sirkulasi/peminjaman');
  }
});

// 3. Simpan Peminjaman Baru
router.post('/peminjaman/create', isAuthenticated, async (req, res) => {
  try {
    const { id_anggota, tanggal_pinjam, tanggal_jatuh_tempo, id_eksemplar } = req.body;
    const id_petugas = req.session.user.id_petugas;

    if (!id_anggota || !id_eksemplar) {
      req.flash('error_msg', 'Pilih anggota dan minimal satu buku untuk dipinjam.');
      return res.redirect('/sirkulasi/peminjaman/create');
    }

    const eksemplarIds = Array.isArray(id_eksemplar) ? id_eksemplar : [id_eksemplar];

    // Validasi Pemblokiran: Cek status keanggotaan & tanggungan kerusakan
    const [member] = await db.query('SELECT * FROM anggota WHERE id_anggota = ?', [id_anggota]);
    if (member && (member.status_keanggotaan === 'Ditangguhkan' || member.flag_kerusakan === 1)) {
      req.flash('error_msg', `⛔ Peminjaman Ditolak! Akun ${member.nama} sedang DITANGGUHKAN karena memiliki catatan tanggungan buku rusak/hilang (${member.keterangan_tanggungan || 'Sanksi Perpustakaan'}).`);
      return res.redirect('/sirkulasi/peminjaman/create');
    }

    // Validasi Pemblokiran: Cek apakah siswa memiliki pinjaman yang melewati jatuh tempo
    const activeLoans = await db.query(`
      SELECT p.* FROM peminjaman p
      JOIN detail_peminjaman dp ON p.id_peminjaman = dp.id_peminjaman
      LEFT JOIN pengembalian pg ON dp.id_detail = pg.id_detail
      WHERE p.id_anggota = ? AND pg.id_pengembalian IS NULL
    `, [id_anggota]);

    const hasLate = (activeLoans || []).some(l => new Date(l.tanggal_jatuh_tempo) < new Date());
    if (hasLate) {
      req.flash('error_msg', `⛔ Peminjaman Ditolak! Anggota ${member ? member.nama : 'siswa'} memiliki tanggungan peminjaman yang MELEWATI JATUH TEMPO. Buku lama wajib dikembalikan terlebih dahulu.`);
      return res.redirect('/sirkulasi/peminjaman/create');
    }

    // Cek batas maksimal pinjam (maksimal 3 buku)
    const resActive = await db.query(
      "SELECT COUNT(*) as activeCount FROM peminjaman p JOIN detail_peminjaman dp ON p.id_peminjaman = dp.id_peminjaman WHERE p.id_anggota = ? AND p.status_peminjaman = 'Dipinjam'",
      [id_anggota]
    );
    const activeCount = (resActive && resActive[0]) ? (resActive[0].activeCount || (resActive[0][0] && resActive[0][0].activeCount) || 0) : 0;

    if (activeCount + eksemplarIds.length > 3) {
      req.flash('error_msg', `Anggota ini sudah meminjam ${activeCount} buku. Batas maksimal peminjaman adalah 3 buku.`);
      return res.redirect('/sirkulasi/peminjaman/create');
    }

    // 1. Simpan Transaksi Peminjaman Utama
    const loanResult = await db.query(
      `INSERT INTO peminjaman (id_anggota, id_petugas, tanggal_pinjam, tanggal_jatuh_tempo, status_peminjaman)
       VALUES (?, ?, ?, ?, 'Dipinjam')`,
      [id_anggota, id_petugas, tanggal_pinjam, tanggal_jatuh_tempo]
    );
    const loanId = loanResult.insertId;

    // 2. Simpan Detail Peminjaman & Update Eksemplar
    for (const eksemplarId of eksemplarIds) {
      const [eksemplar] = await db.query('SELECT id_buku, kondisi FROM eksemplar WHERE id_eksemplar = ?', [eksemplarId]);
      
      await db.query(
        `INSERT INTO detail_peminjaman (id_peminjaman, id_eksemplar, kondisi_saat_pinjam) VALUES (?, ?, ?)`,
        [loanId, eksemplarId, eksemplar.kondisi || 'Baik']
      );

      // Ubah status eksemplar menjadi 'Dipinjam'
      await db.query(`UPDATE eksemplar SET status_ketersediaan = 'Dipinjam' WHERE id_eksemplar = ?`, [eksemplarId]);

      // Kurangi jumlah tersedia pada buku
      await db.query(`UPDATE buku SET jumlah_tersedia = GREATEST(jumlah_tersedia - 1, 0) WHERE id_buku = ?`, [eksemplar.id_buku]);
    }

    // 3. Tambahkan Notifikasi ke Anggota
    await db.query(
      `INSERT INTO notifikasi (id_anggota, jenis_notifikasi, pesan, status_kirim)
       VALUES (?, 'Peminjaman Buku', ?, 'Terkirim')`,
      [id_anggota, `Peminjaman ${eksemplarIds.length} buku Anda berhasil dicatat. Jatuh tempo pengembalian: ${tanggal_jatuh_tempo}. Mohon dirawat dengan baik.`]
    );

    req.flash('success_msg', `Peminjaman #${loanId} berhasil diproses!`);
    res.redirect(`/sirkulasi/peminjaman/detail/${loanId}`);
  } catch (error) {
    console.error('Error simpan peminjaman:', error);
    req.flash('error_msg', 'Gagal memproses peminjaman: ' + error.message);
    res.redirect('/sirkulasi/peminjaman/create');
  }
});

// 4. Detail Peminjaman & Cetak Struk
router.get('/peminjaman/detail/:id', isAuthenticated, async (req, res) => {
  try {
    const loanId = req.params.id;
    const [loan] = await db.query(`
      SELECT p.*, a.nama as nama_anggota, a.nomor_anggota, a.email, a.no_telepon, pt.nama as nama_petugas
      FROM peminjaman p
      JOIN anggota a ON p.id_anggota = a.id_anggota
      LEFT JOIN petugas pt ON p.id_petugas = pt.id_petugas
      WHERE p.id_peminjaman = ?
    `, [loanId]);

    if (!loan) {
      req.flash('error_msg', 'Data peminjaman tidak ditemukan.');
      return res.redirect('/sirkulasi/peminjaman');
    }

    // Detail buku yang dipinjam
    const items = await db.query(`
      SELECT dp.*, e.kode_eksemplar, e.kondisi as kondisi_sekarang, b.judul as judul_buku, b.pengarang,
             pg.id_pengembalian, pg.tanggal_kembali, pg.denda_keterlambatan, pg.total_denda, pg.status_denda, pg.kondisi_saat_kembali,
             k.id_kerusakan, k.tingkat_kerusakan, k.biaya_ganti
      FROM detail_peminjaman dp
      JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      JOIN buku b ON e.id_buku = b.id_buku
      LEFT JOIN pengembalian pg ON dp.id_detail = pg.id_detail
      LEFT JOIN kerusakan k ON pg.id_pengembalian = k.id_pengembalian
      WHERE dp.id_peminjaman = ?
    `, [loanId]);

    res.render('peminjaman/detail', {
      title: `Detail Peminjaman #${loan.id_peminjaman}`,
      loan,
      items
    });
  } catch (error) {
    console.error('Error detail peminjaman:', error);
    req.flash('error_msg', 'Gagal memuat detail peminjaman.');
    res.redirect('/sirkulasi/peminjaman');
  }
});

// 5. Cetak Bukti Peminjaman (Struk)
router.get('/peminjaman/struk/:id', isAuthenticated, async (req, res) => {
  try {
    const loanId = req.params.id;
    const [loan] = await db.query(`
      SELECT p.*, a.nama as nama_anggota, a.nomor_anggota, a.email, a.no_telepon, pt.nama as nama_petugas
      FROM peminjaman p
      JOIN anggota a ON p.id_anggota = a.id_anggota
      LEFT JOIN petugas pt ON p.id_petugas = pt.id_petugas
      WHERE p.id_peminjaman = ?
    `, [loanId]);

    const items = await db.query(`
      SELECT dp.*, e.kode_eksemplar, b.judul as judul_buku, b.pengarang
      FROM detail_peminjaman dp
      JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      JOIN buku b ON e.id_buku = b.id_buku
      WHERE dp.id_peminjaman = ?
    `, [loanId]);

    res.render('peminjaman/struk', {
      layout: false,
      title: `Struk Peminjaman #${loan.id_peminjaman}`,
      loan,
      items
    });
  } catch (error) {
    req.flash('error_msg', 'Gagal memuat struk peminjaman.');
    res.redirect('back');
  }
});

// 6. Daftar Pengembalian & Denda
router.get('/pengembalian', isAuthenticated, async (req, res) => {
  try {
    const returns = await db.query(`
      SELECT pg.*, dp.kondisi_saat_pinjam, e.kode_eksemplar, b.judul as judul_buku,
             a.nama as nama_anggota, a.nomor_anggota, pt.nama as nama_petugas,
             p.tanggal_pinjam, p.tanggal_jatuh_tempo,
             k.tingkat_kerusakan, k.biaya_ganti
      FROM pengembalian pg
      JOIN detail_peminjaman dp ON pg.id_detail = dp.id_detail
      JOIN peminjaman p ON dp.id_peminjaman = p.id_peminjaman
      JOIN anggota a ON p.id_anggota = a.id_anggota
      JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      JOIN buku b ON e.id_buku = b.id_buku
      LEFT JOIN petugas pt ON pg.id_petugas = pt.id_petugas
      LEFT JOIN kerusakan k ON pg.id_pengembalian = k.id_pengembalian
      ORDER BY pg.tanggal_kembali DESC, pg.id_pengembalian DESC
    `);

    res.render('pengembalian/index', {
      title: 'Riwayat Pengembalian & Denda',
      returns
    });
  } catch (error) {
    console.error('Error pengembalian:', error);
    req.flash('error_msg', 'Gagal memuat data pengembalian.');
    res.redirect('/dashboard');
  }
});

// 7. Form Proses Pengembalian per Detail Item
router.get('/pengembalian/proses/:id_detail', isAuthenticated, async (req, res) => {
  try {
    const detailId = req.params.id_detail;
    const [item] = await db.query(`
      SELECT dp.*, p.id_peminjaman, p.tanggal_pinjam, p.tanggal_jatuh_tempo,
             a.id_anggota, a.nama as nama_anggota, a.nomor_anggota,
             e.id_eksemplar, e.kode_eksemplar, e.kondisi as kondisi_sebelum,
             b.id_buku, b.judul as judul_buku, b.pengarang
      FROM detail_peminjaman dp
      JOIN peminjaman p ON dp.id_peminjaman = p.id_peminjaman
      JOIN anggota a ON p.id_anggota = a.id_anggota
      JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      JOIN buku b ON e.id_buku = b.id_buku
      WHERE dp.id_detail = ?
    `, [detailId]);

    if (!item) {
      req.flash('error_msg', 'Item peminjaman tidak ditemukan.');
      return res.redirect('/sirkulasi/peminjaman');
    }

    // Hitung estimasi hari terlambat dan denda
    const today = new Date();
    const dueDate = new Date(item.tanggal_jatuh_tempo);
    const diffTime = today - dueDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const lateDays = diffDays > 0 ? diffDays : 0;
    const lateFine = 0; // SMA 5 Kupang TIDAK menerapkan denda uang!
    const pointReduction = lateDays * 5; // Sanksi edukatif: -5 poin / hari terlambat

    res.render('pengembalian/process', {
      title: `Proses Pengembalian - ${item.kode_eksemplar}`,
      item,
      today: today.toISOString().split('T')[0],
      lateDays,
      lateFine,
      pointReduction
    });
  } catch (error) {
    console.error('Error proses form pengembalian:', error);
    req.flash('error_msg', 'Gagal memuat halaman proses.');
    res.redirect('/sirkulasi/peminjaman');
  }
});

// 8. Simpan Transaksi Pengembalian (Termasuk Cek Kerusakan & Notifikasi)
router.post('/pengembalian/proses/:id_detail', isAuthenticated, async (req, res) => {
  try {
    const detailId = req.params.id_detail;
    const id_petugas = req.session.user.id_petugas;
    const {
      tanggal_kembali,
      hari_terlambat,
      denda_keterlambatan,
      kondisi_saat_kembali,
      ada_kerusakan,
      tingkat_kerusakan,
      deskripsi_kerusakan,
      biaya_ganti,
      status_denda
    } = req.body;

    const [item] = await db.query(`
      SELECT dp.*, p.id_peminjaman, p.id_anggota, e.id_eksemplar, b.id_buku, b.judul
      FROM detail_peminjaman dp
      JOIN peminjaman p ON dp.id_peminjaman = p.id_peminjaman
      JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      JOIN buku b ON e.id_buku = b.id_buku
      WHERE dp.id_detail = ?
    `, [detailId]);

    const fineLate = 0; // Kebijakan SMA 5: Bebas Denda Uang
    const damageCost = 0;
    const totalDenda = 0;
    const daysLateNum = parseInt(hari_terlambat, 10) || 0;

    // 1. Simpan tabel Pengembalian
    const returnResult = await db.query(
      `INSERT INTO pengembalian (id_detail, id_petugas, tanggal_kembali, hari_terlambat, kondisi_saat_kembali, denda_keterlambatan, total_denda, status_denda)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [detailId, id_petugas, tanggal_kembali, daysLateNum, kondisi_saat_kembali, 0, 0, 'Bebas Denda Finansial']
    );

    // Update Kedisiplinan & Sentimen Anggota
    const [currentMember] = await db.query('SELECT * FROM anggota WHERE id_anggota = ?', [item.id_anggota]);
    if (currentMember) {
      let currentScore = currentMember.skor_perilaku || 100;
      let newSentiment = currentMember.sentimen || 'Positif (Disiplin)';
      let isFlagged = currentMember.flag_kerusakan || 0;
      let flagKet = currentMember.keterangan_tanggungan || null;
      let memberStatus = currentMember.status_keanggotaan;

      if (daysLateNum > 0) {
        currentScore = Math.max(20, currentScore - (daysLateNum * 5));
        newSentiment = (currentScore < 70) ? 'Perlu Pembinaan (Sering Terlambat)' : 'Perlu Perhatian';
        // Kirim notifikasi sanksi edukatif
        await db.query(
          `INSERT INTO notifikasi (id_anggota, jenis_notifikasi, pesan, status_kirim)
           VALUES (?, 'Evaluasi Kedisiplinan', ?, 'Terkirim')`,
          [item.id_anggota, `Pengembalian buku "${item.judul}" terlambat ${daysLateNum} hari. Skor kepatuhan Anda berkurang ${daysLateNum * 5} poin (Sisa: ${currentScore}/100).`]
        );
      } else {
        currentScore = Math.min(100, currentScore + 2);
        newSentiment = 'Positif (Disiplin Mengembalikan)';
      }

      if (ada_kerusakan === 'on' || ada_kerusakan === '1' || kondisi_saat_kembali === 'Rusak Sedang' || kondisi_saat_kembali === 'Rusak Berat' || kondisi_saat_kembali === 'Hilang') {
        isFlagged = 1;
        flagKet = `Tanggungan Kerusakan Fisik: Buku "${item.judul}" (${kondisi_saat_kembali}). Catatan: ${deskripsi_kerusakan || 'Perlu perbaikan/penggantian fisik.'}`;
        memberStatus = 'Ditangguhkan'; // Kunci hak peminjaman
      }

      await db.query(
        'UPDATE anggota SET skor_perilaku = ?, sentimen = ?, flag_kerusakan = ?, keterangan_tanggungan = ?, status_keanggotaan = ? WHERE id_anggota = ?',
        [currentScore, newSentiment, isFlagged, flagKet, memberStatus, item.id_anggota]
      );
    }
    const returnId = returnResult.insertId;

    // 2. Jika ada kerusakan, catat ke tabel `kerusakan`
    if (ada_kerusakan === 'on' || ada_kerusakan === '1') {
      await db.query(
        `INSERT INTO kerusakan (id_pengembalian, id_eksemplar, tingkat_kerusakan, deskripsi, biaya_ganti)
         VALUES (?, ?, ?, ?, ?)`,
        [returnId, item.id_eksemplar, tingkat_kerusakan, deskripsi_kerusakan || 'Kerusakan saat pengembalian', damageCost]
      );
    }

    // 3. Update status eksemplar
    const newStatusEksemplar = (kondisi_saat_kembali === 'Rusak Berat' || kondisi_saat_kembali === 'Hilang') 
      ? 'Dalam Perbaikan' 
      : 'Tersedia';

    await db.query(
      `UPDATE eksemplar SET kondisi = ?, status_ketersediaan = ? WHERE id_eksemplar = ?`,
      [kondisi_saat_kembali, newStatusEksemplar, item.id_eksemplar]
    );

    // 4. Update stok buku tersedia
    if (newStatusEksemplar === 'Tersedia') {
      await db.query(`UPDATE buku SET jumlah_tersedia = jumlah_tersedia + 1 WHERE id_buku = ?`, [item.id_buku]);
    }

    // 5. Cek apakah semua buku pada peminjaman ini sudah dikembalikan
    const unreturned = await db.query(`
      SELECT dp.id_detail 
      FROM detail_peminjaman dp 
      LEFT JOIN pengembalian pg ON dp.id_detail = pg.id_detail 
      WHERE dp.id_peminjaman = ? AND pg.id_pengembalian IS NULL
    `, [item.id_peminjaman]);

    if (unreturned.length === 0) {
      await db.query(`UPDATE peminjaman SET status_peminjaman = 'Selesai' WHERE id_peminjaman = ?`, [item.id_peminjaman]);
    }

    // 6. Cek antrean reservasi untuk buku ini
    const [nextReservasi] = await db.query(
      `SELECT * FROM reservasi WHERE id_buku = ? AND status_reservasi = 'Menunggu' ORDER BY nomor_antrean ASC LIMIT 1`,
      [item.id_buku]
    );
    if (nextReservasi) {
      // Ubah status reservasi menjadi 'Siap Diambil'
      const limitPickup = new Date();
      limitPickup.setDate(limitPickup.getDate() + 2); // 2 hari batas ambil
      await db.query(
        `UPDATE reservasi SET status_reservasi = 'Siap Diambil', batas_pengambilan = ? WHERE id_reservasi = ?`,
        [limitPickup.toISOString().split('T')[0], nextReservasi.id_reservasi]
      );

      // Notifikasi ke pemesan
      await db.query(
        `INSERT INTO notifikasi (id_anggota, jenis_notifikasi, pesan, status_kirim)
         VALUES (?, 'Reservasi Siap Diambil', ?, 'Terkirim')`,
        [nextReservasi.id_anggota, `Buku reservasi "${item.judul}" sudah tersedia di perpustakaan. Silakan ambil sebelum ${limitPickup.toISOString().split('T')[0]}.`]
      );
    }

    // 7. Notifikasi selesai pinjam & ajakan memberikan ulasan
    await db.query(
      `INSERT INTO notifikasi (id_anggota, jenis_notifikasi, pesan, status_kirim)
       VALUES (?, 'Pengembalian Buku', ?, 'Terkirim')`,
      [item.id_anggota, `Buku "${item.judul}" telah berhasil dikembalikan. Terima kasih! Jangan lupa beri ulasan & rating bintang untuk buku ini di portal perpustakaan.`]
    );

    req.flash('success_msg', 'Pengembalian buku berhasil diproses!');
    res.redirect(`/sirkulasi/peminjaman/detail/${item.id_peminjaman}`);
  } catch (error) {
    console.error('Error proses simpan pengembalian:', error);
    req.flash('error_msg', 'Gagal memproses pengembalian: ' + error.message);
    res.redirect('/sirkulasi/peminjaman');
  }
});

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
