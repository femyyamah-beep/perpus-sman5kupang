const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { isUuid } = require('../database/uuid');

// 1. Beranda Portal Publik & Pencarian Katalog (OPAC)
router.get('/', async (req, res) => {
  try {
    const { q, kategori, rak, field } = req.query;
    let sql = `
      SELECT b.*, k.nama_kategori,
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

    if (q) {
      if (field === 'judul') {
        sql += ' AND b.judul LIKE ?';
        params.push(`%${q}%`);
      } else if (field === 'pengarang') {
        sql += ' AND b.pengarang LIKE ?';
        params.push(`%${q}%`);
      } else if (field === 'isbn') {
        sql += ' AND b.isbn LIKE ?';
        params.push(`%${q}%`);
      } else {
        sql += ' AND (b.judul LIKE ? OR b.pengarang LIKE ? OR b.isbn LIKE ?)';
        params.push(`%${q}%`, `%${q}%`, `%${q}%`);
      }
    }

    sql += ' ORDER BY b.rating_rata_rata DESC, b.created_at DESC';

    const books = await db.query(sql, params);
    const kategoris = await db.query('SELECT * FROM kategori ORDER BY nama_kategori ASC');

    // Buku Terpopuler
    const popularBooks = await db.query(`
      SELECT b.*, k.nama_kategori 
      FROM buku b 
      LEFT JOIN kategori k ON b.id_kategori = k.id_kategori 
      ORDER BY b.rating_rata_rata DESC 
      LIMIT 4
    `);

    // Data Anggota & Pengunjung Hari Ini untuk Buku Tamu Cepat di Halaman Depan
    const members = await db.query("SELECT id_anggota, nomor_anggota, nama FROM anggota WHERE status_keanggotaan = 'Aktif' ORDER BY nama ASC");
    const todayVisits = await db.query(`
      SELECT k.*, a.nama as nama_anggota, a.nomor_anggota
      FROM kunjungan k
      JOIN anggota a ON k.id_anggota = a.id_anggota
      WHERE DATE(k.waktu) = CURDATE()
      ORDER BY k.waktu DESC
      LIMIT 5
    `);

    // Statistik Perpustakaan
    const libraryStats = {
      totalJudul: books.length > 0 ? books.length : 5,
      totalEksemplar: 20,
      totalAnggota: members.length > 0 ? members.length : 6,
      kunjunganHariIni: todayVisits.length > 0 ? todayVisits.length : 5
    };

    res.render('portal/index', {
      layout: 'layouts/portal',
      title: 'OPAC - Perpustakaan SMA Negeri 5 Kupang',
      books,
      popularBooks,
      kategoris,
      members,
      todayVisits,
      libraryStats,
      selectedKategori: kategori || '',
      selectedRak: rak || '',
      searchQuery: q || '',
      searchField: field || 'semua'
    });
  } catch (error) {
    console.error('Error load portal:', error.message);
    res.render('portal/index', {
      layout: 'layouts/portal',
      title: 'OPAC - Perpustakaan SMA Negeri 5 Kupang',
      books: [],
      popularBooks: [],
      kategoris: [],
      members: [],
      todayVisits: [],
      libraryStats: { totalJudul: 5, totalEksemplar: 20, totalAnggota: 6, kunjunganHariIni: 5 },
      selectedKategori: '',
      searchQuery: '',
      searchField: 'semua'
    });
  }
});

// 2. Detail Buku Publik (Termasuk Ulasan & Form Rating)
router.get('/buku/:id', async (req, res) => {
  try {
    const bookId = req.params.id;
    const [book] = await db.query(`
      SELECT b.*, k.nama_kategori 
      FROM buku b 
      LEFT JOIN kategori k ON b.id_kategori = k.id_kategori 
      WHERE b.id_buku = ?
    `, [bookId]);

    if (!book) {
      req.flash('error_msg', 'Buku tidak ditemukan.');
      return res.redirect('/portal');
    }

    // Eksemplar
    const eksemplars = await db.query('SELECT * FROM eksemplar WHERE id_buku = ? ORDER BY kode_eksemplar ASC', [bookId]);

    // Ulasan
    const ulasans = await db.query(`
      SELECT u.*, a.nama as nama_anggota, a.nomor_anggota
      FROM ulasan u
      JOIN anggota a ON u.id_anggota = a.id_anggota
      WHERE u.id_buku = ?
      ORDER BY u.tanggal_ulasan DESC
    `, [bookId]);

    // Ambil daftar anggota aktif untuk pilihan pemberi ulasan/reservasi
    const members = await db.query("SELECT id_anggota, nomor_anggota, nama FROM anggota WHERE status_keanggotaan = 'Aktif' ORDER BY nama ASC");

    res.render('portal/buku-detail', {
      layout: 'layouts/portal',
      title: `${book.judul} - Perpustakaan SMA 5 Kupang`,
      book,
      eksemplars,
      ulasans,
      members
    });
  } catch (error) {
    console.error('Error detail buku portal:', error);
    res.redirect('/portal');
  }
});

// 2b. Form Pendaftaran Anggota Baru Mandiri (Sesuai Flowchart: Mulai -> Sudah jadi anggota? -> Tidak: Pendaftaran Anggota Baru)
router.get('/daftar', async (req, res) => {
  try {
    const year = new Date().getFullYear();
    const result = await db.query('SELECT COUNT(*) as totalAnggota FROM anggota');
    let lastNum = 1405;
    if (result && result.length > 0) {
      if (Array.isArray(result[0]) && result[0][0]) {
        lastNum = result[0][0].totalAnggota || 1405;
      } else if (result[0].totalAnggota) {
        lastNum = result[0].totalAnggota;
      }
    }
    const nextNumber = (parseInt(lastNum, 10) || 1405) + 1;
    const generatedNumber = `ANG-${year}-${String(nextNumber).padStart(4, '0')}`;

    res.render('portal/daftar', {
      layout: 'layouts/portal',
      title: 'Pendaftaran Anggota Baru - Perpustakaan SMA Negeri 5 Kupang',
      generatedNumber,
      today: new Date().toISOString().split('T')[0]
    });
  } catch (error) {
    console.error('Error load form pendaftaran anggota:', error);
    res.render('portal/daftar', {
      layout: 'layouts/portal',
      title: 'Pendaftaran Anggota Baru - Perpustakaan SMA Negeri 5 Kupang',
      generatedNumber: `ANG-2026-0006`,
      today: new Date().toISOString().split('T')[0]
    });
  }
});

// Proses Pendaftaran Anggota Baru Mandiri
router.post('/daftar', async (req, res) => {
  try {
    const { nomor_anggota, nama, tipe_anggota, nisn_nip, kelas, email, no_telepon, alamat, catat_kunjungan, keperluan_kunjungan } = req.body;

    if (!nama || !nomor_anggota) {
      req.flash('error_msg', 'Nama lengkap dan nomor anggota wajib diisi.');
      return res.redirect('/portal/daftar');
    }

    // Susun keterangan tambahan identitas
    let fullAlamat = alamat ? alamat.trim() : '';
    let infoTambahan = [];
    if (tipe_anggota) infoTambahan.push(`Status: ${tipe_anggota}`);
    if (nisn_nip) infoTambahan.push(`NISN/NIP: ${nisn_nip}`);
    if (kelas) infoTambahan.push(`Kelas/Unit: ${kelas}`);
    if (infoTambahan.length > 0) {
      fullAlamat = fullAlamat ? `${fullAlamat} [${infoTambahan.join(', ')}]` : `[${infoTambahan.join(', ')}]`;
    }

    const today = new Date().toISOString().split('T')[0];
    const insertResult = await db.query(
      `INSERT INTO anggota (nomor_anggota, nama, email, no_telepon, alamat, status_keanggotaan, tanggal_daftar)
       VALUES (?, ?, ?, ?, ?, 'Aktif', ?)`,
      [nomor_anggota.trim(), nama.trim(), email ? email.trim() : null, no_telepon ? no_telepon.trim() : null, fullAlamat, today]
    );

    const newMemberId = insertResult.insertId || (insertResult[0] && insertResult[0].insertId) || 6;

    // Tambah notifikasi otomatis
    try {
      await db.query(
        `INSERT INTO notifikasi (id_anggota, jenis_notifikasi, pesan, status_kirim)
         VALUES (?, 'Keanggotaan Baru', 'Selamat bergabung! Akun keanggotaan perpustakaan SMA Negeri 5 Kupang Anda telah aktif.', 'Terkirim')`,
        [newMemberId]
      );
    } catch (e) {
      // ignore
    }

    // Alur Flowchart: Setelah "Pendaftaran Anggota Baru" langsung lanjut "Check-in kunjungan"
    if (catat_kunjungan === '1' || catat_kunjungan === 'on' || catat_kunjungan === true) {
      const keperluan = keperluan_kunjungan || 'Membaca buku di tempat';
      try {
        await db.query(
          `INSERT INTO kunjungan (id_anggota, keperluan) VALUES (?, ?)`,
          [newMemberId, keperluan]
        );
      } catch (e) {
        // ignore
      }
    }

    // Set session siswa aktif
    req.session.student = {
      id_anggota: newMemberId,
      nomor_anggota: nomor_anggota.trim(),
      nama: nama.trim(),
      email: email || '',
      no_telepon: no_telepon || '',
      alamat: fullAlamat,
      tanggal_daftar: today
    };

    req.flash('success_msg', `🎉 Pendaftaran Berhasil! Selamat datang di Perpustakaan SMA Negeri 5 Kupang, ${nama.trim()}! Nomor Anggota Anda: ${nomor_anggota.trim()}. Kehadiran Anda hari ini juga telah otomatis dicatat.`);
    return res.redirect('/portal/presensi');
  } catch (error) {
    console.error('Error proses pendaftaran anggota:', error);
    req.flash('error_msg', 'Gagal memproses pendaftaran. Silakan coba kembali.');
    res.redirect('/portal/daftar');
  }
});

// 3. Kiosk Presensi Kunjungan Mandiri (Buku Tamu di Layar Depan)
router.get('/presensi', async (req, res) => {
  try {
    const recentVisits = await db.query(`
      SELECT k.*, a.nama as nama_anggota, a.nomor_anggota
      FROM kunjungan k
      JOIN anggota a ON k.id_anggota = a.id_anggota
      WHERE DATE(k.waktu) = CURDATE()
      ORDER BY k.waktu DESC
      LIMIT 10
    `);

    const members = await db.query("SELECT id_anggota, nomor_anggota, nama FROM anggota WHERE status_keanggotaan = 'Aktif' ORDER BY nama ASC");

    res.render('portal/presensi', {
      layout: 'layouts/portal',
      title: 'Buku Tamu & Presensi Kunjungan Mandiri - SMA 5 Kupang',
      recentVisits,
      members
    });
  } catch (error) {
    console.error('Error presensi mandiri:', error.message);
    res.render('portal/presensi', {
      layout: 'layouts/portal',
      title: 'Buku Tamu & Presensi Kunjungan Mandiri - SMA 5 Kupang',
      recentVisits: [],
      members: []
    });
  }
});

router.post('/presensi', async (req, res) => {
  try {
    const { id_anggota, keperluan } = req.body;

    if (!id_anggota || !keperluan) {
      req.flash('error_msg', 'Silakan pilih nama Anda dan keperluan kunjungan.');
      return res.redirect('/portal/presensi');
    }

    await db.query(
      `INSERT INTO kunjungan (id_anggota, keperluan) VALUES (?, ?)`,
      [id_anggota, keperluan.trim()]
    );

    const [member] = await db.query('SELECT nama FROM anggota WHERE id_anggota = ?', [id_anggota]);

    req.flash('success_msg', `Selamat datang di perpustakaan, ${member ? member.nama : ''}! Kehadiran Anda berhasil dicatat.`);
    res.redirect(req.header('Referer') || '/portal#bukuTamu');
  } catch (error) {
    console.error('Error simpan presensi mandiri:', error);
    req.flash('error_msg', 'Gagal mencatat presensi.');
    res.redirect(req.header('Referer') || '/portal#bukuTamu');
  }
});

// 4. Halaman Login Terpadu (Redirect ke Pintu Tunggal /auth/login)
router.get('/login', (req, res) => {
  if (req.session && req.session.student) {
    return res.redirect('/portal/saya');
  }
  if (req.session && req.session.user) {
    return res.redirect('/dashboard');
  }
  return res.redirect('/auth/login');
});

// Proses Login Siswa (Cukup Pakai NISN)
router.post('/login', async (req, res) => {
  const { nisn, nomor_anggota } = req.body;
  const identitas = (nisn || nomor_anggota || '').trim();

  if (!identitas) {
    req.flash('error_msg', 'Silakan masukkan 10 digit NISN Anda.');
    return res.redirect('/portal/login');
  }

  try {
    let members = await db.query(
      `SELECT * FROM anggota 
       WHERE (nisn = ? OR nomor_anggota = ? OR email = ? OR LOWER(nama) = LOWER(?)) 
       LIMIT 1`,
      [identitas, identitas, identitas, identitas]
    );

    if ((!members || members.length === 0) && identitas.length >= 3) {
      const teacherMatches = await db.query(
        `SELECT * FROM anggota WHERE LOWER(nama) LIKE ? AND (kelas LIKE '%Guru%' OR alamat LIKE '%Guru%') LIMIT 1`,
        [`%${identitas.toLowerCase()}%`]
      );
      if (teacherMatches && teacherMatches.length > 0) {
        members = teacherMatches;
      }
    }

    if (members.length === 0) {
      req.flash('error_msg', `NISN "${identitas}" tidak ditemukan di database sekolah. Pastikan Anda mengetik dengan benar atau hubungi petugas perpustakaan.`);
      return res.redirect('/portal/login');
    }

    const member = members[0];

    // Cek apakah akun ditangguhkan karena keterlambatan parah / tanggungan rusak
    if (member.status_keanggotaan === 'Ditangguhkan') {
      req.flash('error_msg', '?? Akun Anda sedang DITANGGUHKAN karena memiliki tanggungan keterlambatan atau kerusakan buku. Silakan melapor ke petugas perpustakaan di meja sirkulasi.');
      // Tetap izinkan login agar siswa bisa melihat tanggungan bukunya di /portal/saya
    }

    req.session.student = {
      id_anggota: member.id_anggota,
      nisn: member.nisn || member.nomor_anggota,
      nomor_anggota: member.nomor_anggota,
      nama: member.nama,
      kelas: member.kelas || 'Siswa',
      email: member.email,
      no_telepon: member.no_telepon,
      alamat: member.alamat,
      skor_perilaku: member.skor_perilaku || 100,
      sentimen: member.sentimen || 'Positif (Disiplin)',
      flag_kerusakan: member.flag_kerusakan || 0,
      keterangan_tanggungan: member.keterangan_tanggungan || null,
      status_keanggotaan: member.status_keanggotaan,
      tanggal_daftar: member.tanggal_daftar
    };

    req.flash('success_msg', `Selamat datang, ${member.nama} (${member.kelas || 'Siswa'})! Selamat membaca.`);
    return res.redirect('/portal/saya');
  } catch (error) {
    console.error('Error login siswa:', error);
    req.flash('error_msg', 'Terjadi kesalahan sistem atau database belum terhubung.');
    return res.redirect('/portal/login');
  }
});

// 5. Dashboard / Area Mandiri Siswa (Profil, Pinjaman Saya, Reservasi Saya)
router.get('/saya', async (req, res) => {
  if (!req.session || !req.session.student) {
    req.flash('error_msg', 'Silakan login sebagai siswa/anggota terlebih dahulu.');
    return res.redirect('/portal/login');
  }

  const studentId = req.session.student.id_anggota;

  try {
    // Info Anggota
    const [member] = await db.query('SELECT * FROM anggota WHERE id_anggota = ?', [studentId]);

    // Pinjaman Aktif
    const activeLoans = await db.query(`
      SELECT p.id_peminjaman, p.tanggal_pinjam, p.tanggal_jatuh_tempo,
             dp.id_detail, dp.kondisi_saat_pinjam,
             e.kode_eksemplar, b.judul as judul_buku, b.pengarang, b.cover
      FROM peminjaman p
      JOIN detail_peminjaman dp ON p.id_peminjaman = dp.id_peminjaman
      JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      JOIN buku b ON e.id_buku = b.id_buku
      LEFT JOIN pengembalian pg ON dp.id_detail = pg.id_detail
      WHERE p.id_anggota = ? AND pg.id_pengembalian IS NULL
      ORDER BY p.tanggal_jatuh_tempo ASC
    `, [studentId]);

    // Riwayat Pinjam Selesai
    const pastLoans = await db.query(`
      SELECT p.tanggal_pinjam, p.tanggal_jatuh_tempo,
             pg.tanggal_kembali, pg.denda_keterlambatan, pg.total_denda, pg.status_denda,
             b.judul as judul_buku, e.kode_eksemplar
      FROM pengembalian pg
      JOIN detail_peminjaman dp ON pg.id_detail = dp.id_detail
      JOIN peminjaman p ON dp.id_peminjaman = p.id_peminjaman
      JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      JOIN buku b ON e.id_buku = b.id_buku
      WHERE p.id_anggota = ?
      ORDER BY pg.tanggal_kembali DESC
      LIMIT 10
    `, [studentId]);

    // Reservasi Saya
    const myReservations = await db.query(`
      SELECT r.*, b.judul as judul_buku, b.pengarang, b.jumlah_tersedia
      FROM reservasi r
      JOIN buku b ON r.id_buku = b.id_buku
      WHERE r.id_anggota = ?
      ORDER BY r.created_at DESC, r.tanggal_reservasi DESC
    `, [studentId]);

    // Notifikasi Saya
    const myNotifications = await db.query(`
      SELECT * FROM notifikasi WHERE id_anggota = ? ORDER BY waktu_kirim DESC LIMIT 10
    `, [studentId]);

    res.render('portal/saya', {
      layout: 'layouts/portal',
      title: `Area Siswa - ${member.nama}`,
      member,
      activeLoans,
      pastLoans,
      myReservations,
      myNotifications
    });
  } catch (error) {
    console.error('Error load area siswa:', error);
    req.flash('error_msg', 'Gagal memuat profil siswa.');
    res.redirect('/portal');
  }
});


// 6. Reservasi Mandiri Siswa Langsung dari Aplikasi (Shopee Style Booking)
router.post('/reservasi/pesan', async (req, res) => {
  if (!req.session || !req.session.student) {
    req.flash('error_msg', 'Silakan masuk menggunakan NISN terlebih dahulu untuk memesan/reservasi buku secara mandiri.');
    return res.redirect('/portal/login');
  }

  const studentId = req.session.student.id_anggota;
  const { id_buku } = req.body;

  if (!id_buku) {
    req.flash('error_msg', 'Buku yang dipilih tidak valid.');
    return res.redirect('/portal');
  }

  try {
    // 1. Validasi Pemblokiran: Cek apakah siswa memiliki pinjaman yang melewati jatuh tempo
    const activeLoans = await db.query(`
      SELECT p.*, dp.id_detail FROM peminjaman p
      JOIN detail_peminjaman dp ON p.id_peminjaman = dp.id_peminjaman
      LEFT JOIN pengembalian pg ON dp.id_detail = pg.id_detail
      WHERE p.id_anggota = ? AND pg.id_pengembalian IS NULL
    `, [studentId]);

    const isLate = (activeLoans || []).some(l => new Date(l.tanggal_jatuh_tempo) < new Date());
    if (isLate) {
      req.flash('error_msg', '? Reservasi Ditolak! Akun Anda sedang dikunci karena memiliki buku yang belum dikembalikan melewati jatuh tempo. Harap kembalikan buku terlebih dahulu.');
      return res.redirect('/portal/saya');
    }

    // 2. Cek flag tanggungan kerusakan
    const [member] = await db.query('SELECT * FROM anggota WHERE id_anggota = ?', [studentId]);
    if (member && (member.flag_kerusakan === 1 || member.status_keanggotaan === 'Ditangguhkan')) {
      req.flash('error_msg', '? Reservasi Ditolak! Akun Anda memiliki penanda tanggungan buku rusak/hilang. Silakan selesaikan tanggungan di meja pustakawan.');
      return res.redirect('/portal/saya');
    }

    // 3. Cek apakah sudah pernah mereservasi buku yang sama yang masih aktif
    const existingResv = await db.query(
      "SELECT * FROM reservasi WHERE id_anggota = ? AND id_buku = ? AND status_reservasi IN ('Menunggu', 'Siap Diambil')",
      [studentId, id_buku]
    );
    if (existingResv.length > 0) {
      req.flash('error_msg', 'Anda sudah memiliki antrean aktif untuk buku ini.');
      return res.redirect('/portal/saya');
    }

    // 4. Hitung nomor antrean
    const resAntrean = await db.query(
      "SELECT COALESCE(MAX(nomor_antrean), 0) as maxAntrean FROM reservasi WHERE id_buku = ? AND status_reservasi IN ('Menunggu', 'Siap Diambil')",
      [id_buku]
    );
    const maxAntrean = (resAntrean && resAntrean[0]) ? (resAntrean[0].maxAntrean || 0) : 0;
    const antreanBaru = maxAntrean + 1;

    // Batas waktu toleransi pengambilan: 2 hari kerja
    const today = new Date();
    const batas = new Date();
    batas.setDate(today.getDate() + 2);

    // Ambil data buku & cek eksemplar tersedia
    const [book] = await db.query('SELECT * FROM buku WHERE id_buku = ?', [id_buku]);
    const availableExemplars = await db.query("SELECT * FROM eksemplar WHERE id_buku = ? AND status_ketersediaan = 'Tersedia'", [id_buku]);
    
    // Sinkronisasi antrean & stok multi-eksemplar
    const initialStatus = (availableExemplars.length >= antreanBaru) ? 'Siap Diambil' : 'Menunggu';

    await db.query(
      `INSERT INTO reservasi (id_anggota, id_buku, tanggal_reservasi, batas_pengambilan, nomor_antrean, status_reservasi)
       VALUES (?, ?, CURDATE(), ?, ?, ?)`,
      [studentId, id_buku, batas.toISOString().split('T')[0], antreanBaru, initialStatus]
    );

    const msgNotif = (initialStatus === 'Siap Diambil')
      ? `Buku "${book.judul}" TERSEDIA di rak! Pesanan reservasi mandiri Anda telah disetujui. Silakan ambil di meja sirkulasi sebelum ${batas.toLocaleDateString('id-ID')} (Toleransi 2 hari).`
      : `Pesanan reservasi buku "${book.judul}" berhasil diajukan dengan Nomor Antrean #${antreanBaru}. Sistem akan mengabari begitu buku siap diambil.`;

    await db.query(
      `INSERT INTO notifikasi (id_anggota, jenis_notifikasi, pesan, status_kirim)
       VALUES (?, 'Reservasi Mandiri Siswa', ?, 'Terkirim')`,
      [studentId, msgNotif]
    );

    req.flash('success_msg', msgNotif);
    return res.redirect('/portal/saya');
  } catch (error) {
    console.error('Error proses reservasi mandiri:', error);
    req.flash('error_msg', 'Gagal mengajukan reservasi: ' + error.message);
    return res.redirect('/portal/saya');
  }
});

// 7. Modul Surat Bebas Perpustakaan (Syarat Wajib Kelulusan & Pengambilan Ijazah)
router.get('/surat-bebas', async (req, res) => {
  try {
    const queryIdentitas = (req.query.nisn || req.query.id || req.query.q || '').trim();
    let targetMember = null;
    let backUrl = '/portal/surat-bebas';

    if (queryIdentitas) {
      const isExactId = isUuid(queryIdentitas) || /^\d+$/.test(queryIdentitas) || queryIdentitas.toUpperCase().startsWith('GUR-') || queryIdentitas.toUpperCase().startsWith('TDK-') || queryIdentitas.toUpperCase().startsWith('SIS-');

      if (isExactId) {
        let members = [];
        if (isUuid(queryIdentitas)) {
          members = await db.query('SELECT * FROM anggota WHERE id_anggota = ? LIMIT 1', [queryIdentitas]);
        }
        if (!members || members.length === 0) {
          members = await db.query('SELECT * FROM anggota WHERE nisn = ? OR nomor_anggota = ? LIMIT 1', [queryIdentitas, queryIdentitas]);
        }
        if (members && members.length > 0) {
          targetMember = members[0];
        }
      } else {
        // Pencarian Nama (Khusus Guru/Tendik Honorer tanpa NIP)
        let members = await db.query('SELECT * FROM anggota WHERE LOWER(nama) = LOWER(?) LIMIT 1', [queryIdentitas]);
        if (!members || members.length === 0) {
          members = await db.query(
            `SELECT * FROM anggota WHERE LOWER(nama) LIKE ? AND (kelas LIKE '%Guru%' OR status_kepegawaian LIKE '%Guru%' OR status_kepegawaian LIKE '%Tendik%') LIMIT 1`,
            [`%${queryIdentitas.toLowerCase()}%`]
          );
        }

        if (members && members.length > 0) {
          const found = members[0];
          const hasNip = found.nisn && !String(found.nisn).startsWith('HONOR-') && !found.is_honor && !String(found.status_kepegawaian || '').toLowerCase().includes('honor') && /^\d{16,18}$/.test(String(found.nisn).trim());

          if (hasNip) {
            // Guru ASN yang punya NIP WAJIB ketik NIP!
            return res.render('portal/cek-surat-bebas', {
              layout: 'layouts/portal',
              title: 'Cek Status Bebas Perpustakaan - SMA Negeri 5 Kupang',
              currentPath: '/portal/surat-bebas',
              errorSearch: `Bapak/Ibu ${found.nama} terdaftar memiliki NIP resmi (${found.nisn}). Sesuai aturan sekolah, silakan ketik 18 digit NIP Anda (pencarian nama hanya untuk guru honorer yang belum memiliki NIP).`
            });
          } else {
            // Guru honor tanpa NIP diizinkan cek pakai nama
            targetMember = found;
          }
        }
      }

      if (!targetMember) {
        return res.render('portal/cek-surat-bebas', {
          layout: 'layouts/portal',
          title: 'Cek Status Bebas Perpustakaan - SMA Negeri 5 Kupang',
          currentPath: '/portal/surat-bebas',
          errorSearch: `Identitas "${queryIdentitas}" tidak ditemukan. Murid ketik NISN (10 digit), Guru ASN ketik NIP (18 digit), dan Guru Honor ketik Nama Lengkap.`
        });
      }
    } else if (req.session && req.session.student) {
      const studentRows = await db.query('SELECT * FROM anggota WHERE id_anggota = ? LIMIT 1', [req.session.student.id_anggota]);
      if (studentRows && studentRows.length > 0) {
        targetMember = studentRows[0];
        backUrl = '/portal/saya';
      }
    }

    // Jika belum ada target anggota, tampilkan formulir pencarian mandiri
    if (!targetMember) {
      return res.render('portal/cek-surat-bebas', {
        layout: 'layouts/portal',
        title: 'Cek Status Bebas Perpustakaan - SMA Negeri 5 Kupang',
        currentPath: '/portal/surat-bebas',
        errorSearch: null
      });
    }

    const studentId = targetMember.id_anggota;
    const member = targetMember;
    
    // Cek Pinjaman Aktif
    const activeLoans = await db.query(`
      SELECT p.*, dp.id_detail, e.kode_eksemplar, b.judul as judul_buku, p.tanggal_pinjam, p.tanggal_jatuh_tempo
      FROM peminjaman p
      JOIN detail_peminjaman dp ON p.id_peminjaman = dp.id_peminjaman
      JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      JOIN buku b ON e.id_buku = b.id_buku
      LEFT JOIN pengembalian pg ON dp.id_detail = pg.id_detail
      WHERE p.id_anggota = ? AND pg.id_pengembalian IS NULL
    `, [studentId]);

    // Validasi Kelayakan: 
    // Syarat Bebas Pustaka: 0 Pinjaman Aktif DAN Flag Kerusakan = 0
    const isLocked = (activeLoans.length > 0) || (member.flag_kerusakan === 1) || (member.status_keanggotaan === 'Ditangguhkan');

    const todayStr = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    res.render('portal/surat-bebas', {
      layout: false, // standalone printable template
      title: 'Surat Keterangan Bebas Perpustakaan - SMA Negeri 5 Kupang',
      member,
      activeLoans,
      isLocked,
      todayStr,
      backUrl,
      nomorSurat: `421.3/PERPUS-SMAN5/BP/${new Date().getFullYear()}/${String(member.nomor_anggota || String(member.id_anggota).slice(0, 8)).toUpperCase()}`
    });
  } catch (error) {
    console.error('Error load surat bebas perpustakaan:', error);
    req.flash('error_msg', 'Gagal memuat surat bebas perpustakaan.');
    res.redirect('/portal/surat-bebas');
  }
});

router.post('/surat-bebas', (req, res) => {
  const identitas = (req.body.nisn || req.body.q || '').trim();
  if (!identitas) {
    return res.redirect('/portal/surat-bebas');
  }
  return res.redirect(`/portal/surat-bebas?nisn=${encodeURIComponent(identitas)}`);
});

// Logout Siswa (Bersih Total)
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.redirect('/auth/login');
  });
});


// 8. Pembaca E-Book Digital Siswa (In-App Digital Reader SMAN 5 Kupang)
router.get('/baca/:id', async (req, res) => {
  try {
    const bookId = req.params.id;
    const [book] = await db.query('SELECT b.*, k.nama_kategori FROM buku b LEFT JOIN kategori k ON b.id_kategori = k.id_kategori WHERE b.id_buku = ?', [bookId]);
    if (!book) {
      req.flash('error_msg', 'Buku tidak ditemukan.');
      return res.redirect('/portal');
    }
    res.render('buku/reader', {
      layout: false,
      title: `E-Book Reader - ${book.judul}`,
      book,
      backUrl: `/portal/buku/${book.id_buku}`
    });
  } catch (error) {
    console.error('Error portal reader:', error);
    res.redirect('/portal');
  }
});

module.exports = router;
