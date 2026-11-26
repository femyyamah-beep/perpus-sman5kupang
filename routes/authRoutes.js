const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../database/db');
const { redirectIfAuthenticated, isAuthenticated } = require('../middleware/auth');

// Halaman Login Tunggal (Satu Pintu untuk Siswa & Petugas)
router.get('/login', redirectIfAuthenticated, (req, res) => {
  res.render('auth/login', {
    layout: false,
    title: 'Pintu Masuk Terpadu - Perpustakaan SMA Negeri 5 Kupang'
  });
});

// Proses Login Terpadu (Satu Form: Deteksi Otomatis Petugas vs Siswa)
router.post('/login', async (req, res) => {
  const { username, password, nisn } = req.body;
  const identitas = (username || nisn || '').trim();

  if (!identitas) {
    req.flash('error_msg', 'Silakan masukkan NISN (Siswa) atau Username (Petugas).');
    return res.redirect('/auth/login');
  }

  try {
    // 1. Cek apakah identitas cocok dengan Akun Petugas / Staf / Kepala Perpustakaan
    const users = await db.query('SELECT * FROM petugas WHERE username = ? LIMIT 1', [identitas]);
    if (users.length > 0) {
      const user = users[0];
      if (!password) {
        req.flash('error_msg', 'Akun Petugas terdeteksi. Silakan masukkan kata sandi (password) Anda.');
        return res.redirect('/auth/login');
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        req.flash('error_msg', 'Kata sandi (password) petugas tidak sesuai.');
        return res.redirect('/auth/login');
      }

      // Bersihkan sesi siswa jika ada
      delete req.session.student;
      // Set session petugas
      req.session.user = {
        id_petugas: user.id_petugas,
        nama: user.nama,
        username: user.username,
        peran: user.peran
      };

      req.flash('success_msg', `Selamat datang kembali, ${user.nama} (${user.peran})!`);
      return res.redirect('/dashboard');
    }

        // 2. Jika bukan Petugas, periksa apakah identitas berupa Angka / ID Resmi (NISN Murid atau NIP Guru)
    const isExactId = /^\d+$/.test(identitas) || identitas.toUpperCase().startsWith('GUR-') || identitas.toUpperCase().startsWith('TDK-') || identitas.toUpperCase().startsWith('SIS-');

    let member = null;

    if (isExactId) {
      // Pencarian dengan NISN Murid (10 digit) atau NIP Guru ASN (18 digit)
      const rows = await db.query(
        `SELECT * FROM anggota WHERE (nisn = ? OR nomor_anggota = ? OR email = ?) LIMIT 1`,
        [identitas, identitas, identitas]
      );
      if (rows && rows.length > 0) {
        member = rows[0];
      }
    } else {
      // Pengguna memasukkan NAMA (Khusus diperuntukkan bagi Guru / Tendik Honorer yang BELUM memiliki NIP)
      let rows = await db.query(
        `SELECT * FROM anggota WHERE LOWER(nama) = LOWER(?) LIMIT 1`,
        [identitas]
      );
      if (!rows || rows.length === 0) {
        rows = await db.query(
          `SELECT * FROM anggota WHERE LOWER(nama) LIKE ? AND (kelas LIKE '%Guru%' OR status_kepegawaian LIKE '%Guru%' OR status_kepegawaian LIKE '%Tendik%') LIMIT 1`,
          [`%${identitas.toLowerCase()}%`]
        );
      }

      if (rows && rows.length > 0) {
        const found = rows[0];
        // Cek apakah guru/tendik ini MEMILIKI NIP resmi
        const hasNip = found.nisn && !String(found.nisn).startsWith('HONOR-') && !found.is_honor && !String(found.status_kepegawaian || '').toLowerCase().includes('honor') && /^\d{16,18}$/.test(String(found.nisn).trim());

        if (hasNip) {
          // Guru yang memiliki NIP resmi TIDAK BOLEH login dengan nama (wajib ketik NIP)
          req.flash('error_msg', `Bapak/Ibu ${found.nama} terdaftar memiliki NIP resmi (${found.nisn}). Sesuai aturan sekolah, silakan ketik 18 Digit NIP Anda. Login dengan Nama hanya untuk Guru Honorer yang belum memiliki NIP.`);
          return res.redirect('/auth/login');
        } else {
          // Guru Honorer yang belum memiliki NIP DIPERBOLEHKAN login dengan nama
          member = found;
        }
      }
    }

    if (member) {
      if (member.status_keanggotaan === 'Ditangguhkan') {
        req.flash('error_msg', '?? Akun Anda sedang DITANGGUHKAN karena memiliki tanggungan keterlambatan atau kerusakan buku. Silakan melapor ke petugas perpustakaan.');
      }

      // Bersihkan sesi petugas jika ada agar tidak bentrok
      delete req.session.user;
      // Set session siswa/guru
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

      req.flash('success_msg', `Selamat datang, ${member.nama} (${member.kelas || 'Anggota'})!`);
      return res.redirect('/portal/saya');
    }

    // 3. Jika tidak ditemukan di kedua entitas
    req.flash('error_msg', `Identitas "${identitas}" tidak ditemukan di database sekolah. Murid gunakan NISN (10 digit), Guru ASN gunakan NIP (18 digit), dan Guru Honor ketik Nama Lengkap.`);
    return res.redirect('/auth/login');
  } catch (error) {
    console.error('Error login tunggal:', error);
    req.flash('error_msg', 'Terjadi kesalahan sistem saat memproses login.');
    return res.redirect('/auth/login');
  }
});

// Logout Bersih Total
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.redirect('/auth/login');
  });
});

// Ganti Password Profil Petugas
router.post('/change-password', isAuthenticated, async (req, res) => {
  const { oldPassword, newPassword, confirmPassword } = req.body;
  const userId = req.session.user.id_petugas;

  if (!oldPassword || !newPassword || !confirmPassword) {
    req.flash('error_msg', 'Semua kolom wajib diisi.');
    return res.redirect('back');
  }

  if (newPassword !== confirmPassword) {
    req.flash('error_msg', 'Konfirmasi password baru tidak cocok.');
    return res.redirect('back');
  }

  try {
    const [user] = await db.query('SELECT password FROM petugas WHERE id_petugas = ?', [userId]);
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      req.flash('error_msg', 'Password lama Anda salah.');
      return res.redirect('back');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    await db.query('UPDATE petugas SET password = ? WHERE id_petugas = ?', [hashedPassword, userId]);

    req.flash('success_msg', 'Password berhasil diperbarui.');
    return res.redirect('back');
  } catch (error) {
    console.error('Error ubah password:', error);
    req.flash('error_msg', 'Gagal memperbarui password.');
    return res.redirect('back');
  }
});

module.exports = router;
