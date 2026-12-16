const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { isAuthenticated, hasRole } = require('../middleware/auth');

// 1. Daftar Anggota
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const { status, search, tingkat } = req.query;
    let sql = `
      SELECT a.*, 
        (SELECT COUNT(*) FROM peminjaman p WHERE p.id_anggota = a.id_anggota AND p.status_peminjaman = 'Dipinjam') as pinjam_aktif,
        (SELECT COUNT(*) FROM kunjungan k WHERE k.id_anggota = a.id_anggota) as total_kunjungan
      FROM anggota a
      WHERE 1=1
    `;
    const params = [];

    if (status) {
      sql += ' AND a.status_keanggotaan = ?';
      params.push(status);
    }

    if (search) {
      sql += ' AND (a.nama LIKE ? OR a.nomor_anggota LIKE ? OR a.nisn LIKE ? OR a.kelas LIKE ? OR a.email LIKE ? OR a.no_telepon LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
    }

    sql += ' ORDER BY a.created_at DESC, a.tanggal_daftar DESC, a.nomor_anggota DESC';

    const allMembers = await db.query(sql, params);

    // Hitung statistik per jenjang kelas X, XI, XII, Guru (PNS & Honor), dan Tenaga Kependidikan
    let countX = 0;
    let countXI = 0;
    let countXII = 0;
    let countGuru = 0;
    let countGuruHonor = 0;
    let countTendik = 0;
    let countTendikHonor = 0;

    (allMembers || []).forEach(m => {
      const k = (m.kelas || '').toUpperCase().trim();
      if (k.startsWith('XII')) countXII++;
      else if (k.startsWith('XI')) countXI++;
      else if (k.startsWith('X ') || k === 'X' || k.startsWith('X-')) countX++;
      else if (k.includes('GURU')) {
        countGuru++;
        if (k.includes('HONOR') || m.is_honor) countGuruHonor++;
      } else if (k.includes('TENDIK') || k.includes('KEPENDIDIKAN')) {
        countTendik++;
        if (k.includes('HONOR') || m.is_honor) countTendikHonor++;
      }
    });

    let filteredMembers = allMembers || [];
    if (tingkat === 'X') {
      filteredMembers = filteredMembers.filter(m => (m.kelas || '').toUpperCase().startsWith('X ') || (m.kelas || '').toUpperCase() === 'X' || (m.kelas || '').toUpperCase().startsWith('X-'));
    } else if (tingkat === 'XI') {
      filteredMembers = filteredMembers.filter(m => (m.kelas || '').toUpperCase().startsWith('XI'));
    } else if (tingkat === 'XII') {
      filteredMembers = filteredMembers.filter(m => (m.kelas || '').toUpperCase().startsWith('XII'));
    } else if (tingkat === 'Guru') {
      filteredMembers = filteredMembers.filter(m => (m.kelas || '').toUpperCase().includes('GURU'));
    } else if (tingkat === 'GuruHonor') {
      filteredMembers = filteredMembers.filter(m => (m.kelas || '').toUpperCase().includes('GURU') && ((m.kelas || '').toUpperCase().includes('HONOR') || m.is_honor));
    } else if (tingkat === 'Tendik') {
      filteredMembers = filteredMembers.filter(m => (m.kelas || '').toUpperCase().includes('TENDIK') || (m.kelas || '').toUpperCase().includes('KEPENDIDIKAN'));
    } else if (tingkat === 'TendikHonor') {
      filteredMembers = filteredMembers.filter(m => (m.kelas || '').toUpperCase().includes('TENDIK HONOR') || ((m.kelas || '').toUpperCase().includes('TENDIK') && m.is_honor));
    }

    res.render('anggota/index', {
      title: 'Data Anggota Perpustakaan - SMA 5 Kupang',
      members: filteredMembers,
      selectedStatus: status || '',
      selectedTingkat: tingkat || '',
      searchQuery: search || '',
      statsTingkat: {
        total: (allMembers || []).length,
        countX,
        countXI,
        countXII,
        countGuru,
        countGuruHonor,
        countTendik,
        countTendikHonor
      }
    });
  } catch (error) {
    console.error('Error load anggota:', error);
    req.flash('error_msg', 'Gagal memuat data anggota.');
    res.redirect('/dashboard');
  }
});

// Helper buat nomor anggota unik berikutnya (anti bentrok setelah ada anggota dihapus)
async function generateNextMemberNumber() {
  const year = new Date().getFullYear();
  const prefix = `ANG-${year}-`;
  const rows = await db.query('SELECT nomor_anggota FROM anggota WHERE nomor_anggota LIKE ?', [`${prefix}%`]);
  let maxSeq = 1405;
  (rows || []).forEach(r => {
    const code = String(r.nomor_anggota || '');
    const suffix = parseInt(code.slice(prefix.length), 10);
    if (!Number.isNaN(suffix) && suffix > maxSeq) {
      maxSeq = suffix;
    }
  });
  return `${prefix}${String(maxSeq + 1).padStart(4, '0')}`;
}

// 2. Form Tambah Anggota
router.get('/create', isAuthenticated, async (req, res) => {
  try {
    const generatedNumber = await generateNextMemberNumber();

    res.render('anggota/create', {
      title: 'Pendaftaran Anggota Baru',
      generatedNumber,
      today: new Date().toISOString().split('T')[0]
    });
  } catch (error) {
    req.flash('error_msg', 'Gagal memuat form.');
    res.redirect('/anggota');
  }
});

// 3. Simpan Anggota Baru
router.post('/create', isAuthenticated, async (req, res) => {
  try {
    const { nomor_anggota, nisn, nama, kelas, email, no_telepon, alamat, status_keanggotaan, tanggal_daftar } = req.body;
    const cleanNama = (nama || '').trim();
    if (!cleanNama) {
      req.flash('error_msg', 'Nama lengkap anggota wajib diisi.');
      return res.redirect('/anggota/create');
    }

    let memberNumber = (nomor_anggota || '').trim();
    if (!memberNumber) {
      memberNumber = await generateNextMemberNumber();
    } else {
      const existing = await db.query('SELECT id_anggota FROM anggota WHERE nomor_anggota = ?', [memberNumber]);
      if (existing && existing.length > 0) {
        memberNumber = await generateNextMemberNumber();
      }
    }

    const cleanNisn = nisn && nisn.trim() ? nisn.trim() : null;
    const cleanKelas = kelas && kelas.trim() ? kelas.trim() : null;

    const result = await db.query(
      `INSERT INTO anggota (nomor_anggota, nisn, nama, kelas, email, no_telepon, alamat, status_keanggotaan, tanggal_daftar)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [memberNumber, cleanNisn, cleanNama, cleanKelas, email ? email.trim() : null, no_telepon ? no_telepon.trim() : null, alamat ? alamat.trim() : null, status_keanggotaan || 'Aktif', tanggal_daftar || new Date().toISOString().split('T')[0]]
    );

    const newId = result.insertId;

    // Tambah notifikasi otomatis (opsional, jangan gagalkan simpan anggota jika gagal)
    try {
      await db.query(
        `INSERT INTO notifikasi (id_anggota, jenis_notifikasi, pesan, status_kirim)
         VALUES (?, 'Keanggotaan Baru', 'Selamat bergabung! Akun keanggotaan perpustakaan SMA Negeri 5 Kupang Anda telah aktif.', 'Terkirim')`,
        [newId]
      );
    } catch (notifErr) {
      console.warn('Peringatan notifikasi anggota baru:', notifErr.message);
    }

    req.flash('success_msg', `Anggota "${cleanNama}" (${memberNumber}) berhasil didaftarkan!`);
    res.redirect('/anggota');
  } catch (error) {
    console.error('Error simpan anggota:', error);
    req.flash('error_msg', 'Gagal mendaftar: ' + (error.message || 'Nomor anggota atau data telah digunakan.'));
    res.redirect('/anggota/create');
  }
});

// 4. Detail Anggota & Riwayat
router.get('/detail/:id', isAuthenticated, async (req, res) => {
  try {
    const memberId = req.params.id;
    const [member] = await db.query('SELECT * FROM anggota WHERE id_anggota = ?', [memberId]);

    if (!member) {
      req.flash('error_msg', 'Anggota tidak ditemukan.');
      return res.redirect('/anggota');
    }

    // Riwayat Peminjaman
    const loans = await db.query(`
      SELECT p.*, dp.id_detail, dp.kondisi_saat_pinjam, e.kode_eksemplar, b.judul as judul_buku,
             pg.id_pengembalian, pg.tanggal_kembali, pg.denda_keterlambatan, pg.status_denda
      FROM peminjaman p
      JOIN detail_peminjaman dp ON p.id_peminjaman = dp.id_peminjaman
      JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      JOIN buku b ON e.id_buku = b.id_buku
      LEFT JOIN pengembalian pg ON dp.id_detail = pg.id_detail
      WHERE p.id_anggota = ?
      ORDER BY p.created_at DESC, p.tanggal_pinjam DESC
    `, [memberId]);

    // Riwayat Kunjungan
    const visits = await db.query('SELECT * FROM kunjungan WHERE id_anggota = ? ORDER BY waktu DESC LIMIT 10', [memberId]);

    // Riwayat Reservasi
    const reservations = await db.query(`
      SELECT r.*, b.judul as judul_buku
      FROM reservasi r
      JOIN buku b ON r.id_buku = b.id_buku
      WHERE r.id_anggota = ?
      ORDER BY r.created_at DESC, r.tanggal_reservasi DESC
    `, [memberId]);

    res.render('anggota/detail', {
      title: `Profil Anggota - ${member.nama}`,
      member,
      loans,
      visits,
      reservations
    });
  } catch (error) {
    console.error('Error detail anggota:', error);
    req.flash('error_msg', 'Gagal memuat detail anggota.');
    res.redirect('/anggota');
  }
});

// 5. Cetak Kartu Anggota & Kartu Kuning Peminjaman SMAN 5 Kupang
router.get('/kartu/:id', isAuthenticated, async (req, res) => {
  try {
    const memberRows = await db.query('SELECT * FROM anggota WHERE id_anggota = ?', [req.params.id]);
    const member = (memberRows && memberRows[0]) ? (memberRows[0][0] || memberRows[0]) : null;
    if (!member) {
      req.flash('error_msg', 'Anggota tidak ditemukan.');
      return res.redirect('/anggota');
    }

    // Ambil riwayat peminjaman buku mandiri siswa ini
    const loans = await db.query(`
      SELECT p.*, COALESCE(b.judul, 'Buku Pelajaran') as judul_buku,
             pg.tanggal_kembali, COALESCE(pt.nama, 'Petugas') as nama_petugas
      FROM peminjaman p
      LEFT JOIN detail_peminjaman dp ON p.id_peminjaman = dp.id_peminjaman
      LEFT JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      LEFT JOIN buku b ON e.id_buku = b.id_buku
      LEFT JOIN pengembalian pg ON dp.id_detail = pg.id_detail
      LEFT JOIN petugas pt ON p.id_petugas = pt.id_petugas
      WHERE p.id_anggota = ?
      ORDER BY p.tanggal_pinjam ASC, p.id_peminjaman ASC
    `, [member.id_anggota]);

    // Ekstrak kelas dari alamat siswa
    let kelasSiswa = 'X-A';
    if (member.alamat && member.alamat.includes('Kelas:')) {
      const match = member.alamat.match(/Kelas:\s*([^\]]+)/i);
      if (match) kelasSiswa = match[1].trim();
    }

    res.render('anggota/kartu', {
      layout: false,
      title: `Kartu Perpustakaan SMAN 5 Kupang - ${member.nama}`,
      member,
      kelasSiswa,
      loans: loans || []
    });
  } catch (error) {
    console.error('Error load kartu:', error);
    req.flash('error_msg', 'Gagal memuat kartu anggota.');
    res.redirect('/anggota');
  }
});

// 6. Form Edit Anggota
router.get('/edit/:id', isAuthenticated, async (req, res) => {
  try {
    const [member] = await db.query('SELECT * FROM anggota WHERE id_anggota = ?', [req.params.id]);
    if (!member) {
      req.flash('error_msg', 'Anggota tidak ditemukan.');
      return res.redirect('/anggota');
    }

    res.render('anggota/edit', {
      title: `Edit Anggota - ${member.nama}`,
      member
    });
  } catch (error) {
    req.flash('error_msg', 'Gagal memuat form edit.');
    res.redirect('/anggota');
  }
});

// 7. Simpan Perubahan Anggota
router.post('/edit/:id', isAuthenticated, async (req, res) => {
  try {
    const memberId = req.params.id;
    const { nama, email, no_telepon, alamat, status_keanggotaan } = req.body;

    await db.query(
      `UPDATE anggota SET nama = ?, email = ?, no_telepon = ?, alamat = ?, status_keanggotaan = ? WHERE id_anggota = ?`,
      [nama.trim(), email || null, no_telepon || null, alamat || null, status_keanggotaan, memberId]
    );

    req.flash('success_msg', 'Data anggota berhasil diperbarui.');
    res.redirect(`/anggota/detail/${memberId}`);
  } catch (error) {
    console.error('Error update anggota:', error);
    req.flash('error_msg', 'Gagal memperbarui data anggota.');
    res.redirect(`/anggota/edit/${req.params.id}`);
  }
});

// 8. Hapus Anggota
router.post('/delete/:id', isAuthenticated, hasRole(['Admin']), async (req, res) => {
  try {
    await db.query('DELETE FROM anggota WHERE id_anggota = ?', [req.params.id]);
    req.flash('success_msg', 'Data anggota berhasil dihapus.');
    res.redirect('/anggota');
  } catch (error) {
    console.error('Error hapus anggota:', error);
    req.flash('error_msg', 'Gagal menghapus: Anggota ini memiliki riwayat transaksi aktif.');
    res.redirect('/anggota');
  }
});


// 9. Cetak / Terbitkan Surat Bebas Perpustakaan (Syarat Ijazah / Kelulusan)
router.get('/:id/surat-bebas', isAuthenticated, async (req, res) => {
  try {
    const memberId = req.params.id;
    const [member] = await db.query('SELECT * FROM anggota WHERE id_anggota = ?', [memberId]);
    if (!member) {
      req.flash('error_msg', 'Data anggota tidak ditemukan.');
      return res.redirect('/anggota');
    }

    const activeLoans = await db.query(`
      SELECT p.*, dp.id_detail, e.kode_eksemplar, b.judul as judul_buku, p.tanggal_pinjam, p.tanggal_jatuh_tempo
      FROM peminjaman p
      JOIN detail_peminjaman dp ON p.id_peminjaman = dp.id_peminjaman
      JOIN eksemplar e ON dp.id_eksemplar = e.id_eksemplar
      JOIN buku b ON e.id_buku = b.id_buku
      LEFT JOIN pengembalian pg ON dp.id_detail = pg.id_detail
      WHERE p.id_anggota = ? AND pg.id_pengembalian IS NULL
    `, [memberId]);

    const isLocked = (activeLoans.length > 0) || (member.flag_kerusakan === 1) || (member.status_keanggotaan === 'Ditangguhkan');
    const todayStr = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    res.render('portal/surat-bebas', {
      layout: false,
      title: `Surat Bebas Perpustakaan - ${member.nama}`,
      member,
      activeLoans,
      isLocked,
      todayStr,
      backUrl: '/anggota',
      nomorSurat: `421.3/PERPUS-SMAN5/BP/${new Date().getFullYear()}/${String(member.id_anggota).padStart(4, '0')}`
    });
  } catch (error) {
    console.error('Error load surat bebas anggota:', error);
    req.flash('error_msg', 'Gagal memuat surat bebas perpustakaan.');
    res.redirect('/anggota');
  }
});

module.exports = router;
