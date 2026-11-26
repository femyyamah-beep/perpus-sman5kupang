const bcrypt = require('bcryptjs');

async function runSeed(pool) {
  try {
    console.log('🌱 Menjalankan seeding data awal untuk SMA Negeri 5 Kupang...');

    // 1. Seed Petugas (password default: admin123)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const [petugasCount] = await pool.query('SELECT COUNT(*) as count FROM petugas');
    if (petugasCount[0].count === 0) {
      await pool.query(
        `INSERT INTO petugas (nama, username, password, peran) VALUES 
        ('Administrator Perpus', 'admin', ?, 'Admin'),
        ('Laurensius H. Huler, S.Pd., MM', 'kepala', ?, 'Kepala Perpustakaan'),
        ('Maria Ermelinda Naru, SE', 'administrasi', ?, 'Pustakawan'),
        ('Nobertus Wadu Mola, S.Sos', 'sirkulasi', ?, 'Pustakawan'),
        ('Ruben Djami', 'referensi', ?, 'Pustakawan'),
        ('Maria Felisia Nay, SE', 'teknis', ?, 'Pustakawan')`,
        [hashedPassword, hashedPassword, hashedPassword, hashedPassword, hashedPassword, hashedPassword]
      );
      console.log('   ✅ Seed 6 Petugas & Tim Perpustakaan berhasil dibuat. Password: admin123');
    }

    // 2. Seed Kategori (Hanya 2 kategori resmi SMAN 5 Kupang: Buku Mata Pelajaran & Fiksi)
    const [kategoriCount] = await pool.query('SELECT COUNT(*) as count FROM kategori');
    if (kategoriCount[0].count === 0) {
      await pool.query(
        `INSERT INTO kategori (nama_kategori) VALUES 
        ('Buku Mata Pelajaran'),
        ('Fiksi')`
      );
      console.log('   ✅ Seed Kategori berhasil.');
    }

    // 3. Seed Anggota Siswa & Guru Resmi SMAN 5 Kupang
    const [anggotaCount] = await pool.query('SELECT COUNT(*) as count FROM anggota');
    if (anggotaCount[0].count === 0) {
      let realStudents = [];
      let realTeachers = [];
      let realTendik = [];
      try {
        realStudents = require('./realStudents.json');
        realTeachers = require('./realTeachers.json');
        realTendik = require('./realTendik.json');
      } catch (e) {}

      for (const s of realStudents) {
        await pool.query(
          `INSERT INTO anggota (nomor_anggota, nama, email, no_telepon, alamat, status_keanggotaan, tanggal_daftar) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [s.nomor_anggota, s.nama, s.email, s.no_telepon, s.alamat, s.status_keanggotaan, s.tanggal_daftar]
        );
      }
      for (const t of realTeachers) {
        await pool.query(
          `INSERT INTO anggota (nomor_anggota, nama, email, no_telepon, alamat, status_keanggotaan, tanggal_daftar) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [t.nomor_anggota, t.nama, t.email, t.no_telepon, t.alamat, t.status_keanggotaan, t.tanggal_daftar]
        );
      }
      for (const t of realTendik) {
        await pool.query(
          `INSERT INTO anggota (nomor_anggota, nama, email, no_telepon, alamat, status_keanggotaan, tanggal_daftar) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [t.nomor_anggota, t.nama, t.email, t.no_telepon, t.alamat, t.status_keanggotaan, t.tanggal_daftar]
        );
      }
      console.log(`   ✅ Seed Anggota berhasil (${realStudents.length + realTeachers.length + realTendik.length} civitas resmi SMAN 5 Kupang).`);
    }
      console.log('   ✅ Seed Eksemplar Buku berhasil.');
    }

    // 6. Seed Kunjungan
    const [kunjunganCount] = await pool.query('SELECT COUNT(*) as count FROM kunjungan');
    if (kunjunganCount[0].count === 0) {
      await pool.query(
        `INSERT INTO kunjungan (id_anggota, waktu, keperluan) VALUES 
        (1, NOW() - INTERVAL 2 DAY, 'Membaca buku dan mengerjakan tugas kelompok'),
        (2, NOW() - INTERVAL 1 DAY, 'Meminjam buku referensi Matematika'),
        (3, NOW() - INTERVAL 4 HOUR, 'Membaca koran dan literasi pagi'),
        (4, NOW() - INTERVAL 1 HOUR, 'Mengembalikan buku')`
      );
      console.log('   ✅ Seed Kunjungan berhasil.');
    }

    // 7. Peminjaman dikosongkan agar mulai baru

    // 8. Seed Ulasan
    const [ulasanCount] = await pool.query('SELECT COUNT(*) as count FROM ulasan');
    if (ulasanCount[0].count === 0) {
      await pool.query(
        `INSERT INTO ulasan (id_buku, id_anggota, rating, komentar, tanggal_ulasan) VALUES 
        (1, 1, 5, 'Buku matematika ini penjelasannya sangat jelas dan disertai contoh soal kontekstual yang mudah dipahami!', NOW() - INTERVAL 1 DAY),
        (2, 2, 5, 'Sangat membantu dalam memahami logika pemrograman Python untuk pemula SMA.', NOW() - INTERVAL 2 DAY),
        (4, 3, 5, 'Novel yang sangat luar biasa dan menginspirasi semangat belajar kami di NTT.', NOW() - INTERVAL 5 DAY)`
      );
      console.log('   ✅ Seed Ulasan & Rating berhasil.');
    }

    // 9. Seed Notifikasi
    const [notifCount] = await pool.query('SELECT COUNT(*) as count FROM notifikasi');
    if (notifCount[0].count === 0) {
      await pool.query(
        `INSERT INTO notifikasi (id_anggota, jenis_notifikasi, pesan, waktu_kirim, status_kirim) VALUES 
        (1, 'Pengingat Jatuh Tempo', 'Buku Matematika Tingkat Lanjut SMA Kelas XI memiliki jatuh tempo dalam 4 hari ke depan.', NOW(), 'Terkirim'),
        (2, 'Pendaftaran Anggota', 'Selamat! Akun keanggotaan perpustakaan SMA Negeri 5 Kupang Anda telah aktif.', NOW() - INTERVAL 7 DAY, 'Dibaca')`
      );
      console.log('   ✅ Seed Notifikasi berhasil.');
    }

    console.log('🎉 Seeding database Sistem Perpustakaan selesai dengan sempurna!');
  } catch (error) {
    console.error('❌ Gagal menjalankan seed:', error);
  }
}

if (require.main === module) {
  const { initDatabase, getPool } = require('./db');
  (async () => {
    const p = await initDatabase();
    if (p) {
      await runSeed(p);
      process.exit(0);
    } else {
      console.log('Tidak dapat seeding karena database belum tersambung.');
      process.exit(1);
    }
  })();
}

module.exports = { runSeed };
