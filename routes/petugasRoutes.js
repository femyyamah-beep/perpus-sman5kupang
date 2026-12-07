const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../database/db');
const { isAuthenticated, hasRole } = require('../middleware/auth');

// Hanya Admin yang bisa mengelola petugas
router.use(isAuthenticated, hasRole(['Admin']));

// 1. Daftar Petugas
router.get('/', async (req, res) => {
  try {
    const officers = await db.query('SELECT id_petugas, nama, username, peran, jabatan, nip, foto, created_at FROM petugas ORDER BY id_petugas ASC');
    res.render('petugas/index', {
      title: 'Manajemen Petugas & Tim Perpustakaan - SMA 5 Kupang',
      officers
    });
  } catch (error) {
    console.error('Error load petugas:', error);
    req.flash('error_msg', 'Gagal memuat data petugas.');
    res.redirect('/dashboard');
  }
});

// 2. Tambah Petugas Baru
router.post('/create', async (req, res) => {
  try {
    const { nama, username, password, peran } = req.body;

    if (!nama || !username || !password || !peran) {
      req.flash('error_msg', 'Semua kolom wajib diisi.');
      return res.redirect('/petugas');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await db.query(
      `INSERT INTO petugas (nama, username, password, peran) VALUES (?, ?, ?, ?)`,
      [nama.trim(), username.trim().toLowerCase(), hashedPassword, peran]
    );

    req.flash('success_msg', `Petugas "${nama}" (${peran}) berhasil ditambahkan.`);
    res.redirect('/petugas');
  } catch (error) {
    console.error('Error tambah petugas:', error);
    req.flash('error_msg', 'Gagal menambah petugas: Username mungkin sudah digunakan.');
    res.redirect('/petugas');
  }
});

// 3. Edit Petugas
router.post('/edit/:id', async (req, res) => {
  try {
    const { nama, peran, jabatan, nip, new_password } = req.body;
    const officerId = req.params.id;

    if (new_password && new_password.trim().length > 0) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(new_password.trim(), salt);
      await db.query(
        `UPDATE petugas SET nama = ?, peran = ?, jabatan = ?, nip = ?, password = ? WHERE id_petugas = ?`,
        [nama.trim(), peran, jabatan || '', nip || '', hashedPassword, officerId]
      );
    } else {
      await db.query(
        `UPDATE petugas SET nama = ?, peran = ?, jabatan = ?, nip = ? WHERE id_petugas = ?`,
        [nama.trim(), peran, jabatan || '', nip || '', officerId]
      );
    }

    req.flash('success_msg', 'Data petugas berhasil diperbarui.');
    res.redirect('/petugas');
  } catch (error) {
    req.flash('error_msg', 'Gagal memperbarui petugas.');
    res.redirect('/petugas');
  }
});

// 4. Hapus Petugas
router.post('/delete/:id', async (req, res) => {
  try {
    if (String(req.params.id) === String(req.session.user.id_petugas)) {
      req.flash('error_msg', 'Anda tidak dapat menghapus akun Anda sendiri yang sedang aktif.');
      return res.redirect('/petugas');
    }

    await db.query('DELETE FROM petugas WHERE id_petugas = ?', [req.params.id]);
    req.flash('success_msg', 'Petugas berhasil dihapus.');
    res.redirect('/petugas');
  } catch (error) {
    req.flash('error_msg', 'Gagal menghapus petugas.');
    res.redirect('/petugas');
  }
});

module.exports = router;
