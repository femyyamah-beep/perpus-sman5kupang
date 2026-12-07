const bcrypt = require('bcryptjs');
const { newUuid, deterministicUuid } = require('./uuid');

async function runSeed(pool) {
  try {
    console.log('🌱 Menjalankan seeding data awal (UUID) untuk SMA Negeri 5 Kupang...');

    // 1. Seed Petugas (password default: admin123)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const [petugasCount] = await pool.query('SELECT COUNT(*) as count FROM petugas');
    if (petugasCount[0].count === 0) {
      const officers = [
        [deterministicUuid('petugas', 1), 'Administrator Perpus', 'admin', hashedPassword, 'Admin', 'Administrator Sistem & IT', '-', '/uploads/petugas/default.png'],
        [deterministicUuid('petugas', 2), 'Laurensius H. Huler, S.Pd., MM', 'kepala', hashedPassword, 'Kepala Perpustakaan', 'Kepala Perpustakaan', '196707121998011002', '/uploads/petugas/foto-laurensius.png'],
        [deterministicUuid('petugas', 3), 'Maria Ermelinda Naru, SE', 'administrasi', hashedPassword, 'Pustakawan', 'Layanan Administrasi', 'NIPPPK: 199502282025212070', '/uploads/petugas/foto-maria-ermelinda.png'],
        [deterministicUuid('petugas', 4), 'Nobertus Wadu Mola, S.Sos', 'sirkulasi', hashedPassword, 'Pustakawan', 'Layanan Sirkulasi', 'NIPPPK: 197709082025211028', '/uploads/petugas/foto-nobertus.png'],
        [deterministicUuid('petugas', 5), 'Ruben Djami', 'referensi', hashedPassword, 'Pustakawan', 'Layanan Referensi', '19700806201408001', '/uploads/petugas/foto-ruben.png'],
        [deterministicUuid('petugas', 6), 'Maria Felisia Nay, SE', 'teknis', hashedPassword, 'Pustakawan', 'Layanan Teknis', 'NIPPPK: 199611202025212041', '/uploads/petugas/foto-maria-felisia.png']
      ];
      for (const o of officers) {
        await pool.query(
          `INSERT INTO petugas (id_petugas, nama, username, password, peran, jabatan, nip, foto) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          o
        );
      }
      console.log('   ✅ Seed 6 Petugas & Tim Perpustakaan (UUID) berhasil dibuat.');
    }

    // 2. Seed Kategori (Buku Mata Pelajaran & Fiksi)
    const [kategoriCount] = await pool.query('SELECT COUNT(*) as count FROM kategori');
    if (kategoriCount[0].count === 0) {
      await pool.query(
        `INSERT INTO kategori (id_kategori, nama_kategori) VALUES (?, ?), (?, ?)`,
        [
          deterministicUuid('kategori', 1), 'Buku Mata Pelajaran',
          deterministicUuid('kategori', 2), 'Fiksi'
        ]
      );
      console.log('   ✅ Seed Kategori (UUID) berhasil.');
    }

    // 3. Seed Anggota Siswa, Guru & Tendik Resmi SMAN 5 Kupang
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

      const allMembers = [...realStudents, ...realTeachers, ...realTendik];
      for (const m of allMembers) {
        await pool.query(
          `INSERT INTO anggota (id_anggota, nomor_anggota, nisn, nama, kelas, email, no_telepon, alamat, status_keanggotaan, skor_perilaku, sentimen, flag_kerusakan, tanggal_daftar) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            m.id_anggota || newUuid(),
            m.nomor_anggota,
            m.nisn || null,
            m.nama,
            m.kelas || null,
            m.email || null,
            m.no_telepon || null,
            m.alamat || null,
            m.status_keanggotaan || 'Aktif',
            m.skor_perilaku || 100,
            m.sentimen || 'Positif (Disiplin)',
            m.flag_kerusakan || 0,
            m.tanggal_daftar || new Date().toISOString().split('T')[0]
          ]
        );
      }
      console.log(`   ✅ Seed Anggota (UUID) berhasil (${allMembers.length} civitas resmi SMAN 5 Kupang).`);
    }

    // 4. Seed Katalog Buku & Eksemplar dari mockStore
    const [bukuCount] = await pool.query('SELECT COUNT(*) as count FROM buku');
    if (bukuCount[0].count === 0) {
      const mockStore = require('./mockStore');
      for (const b of (mockStore.data.buku || [])) {
        await pool.query(
          `INSERT INTO buku (id_buku, id_kategori, isbn, judul, pengarang, penerbit, nomor_panggil, lokasi_rak, tahun_terbit, jumlah_buku, jumlah_tersedia, rating_rata_rata, deskripsi, cover, jenis_koleksi, link_ebook)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            b.id_buku || newUuid(),
            b.id_kategori || null,
            b.isbn || null,
            b.judul,
            b.pengarang || null,
            b.penerbit || null,
            b.nomor_panggil || null,
            b.lokasi_rak || null,
            b.tahun_terbit || null,
            b.jumlah_buku || 0,
            b.jumlah_tersedia || 0,
            b.rating_rata_rata || 0,
            b.deskripsi || null,
            b.cover || null,
            b.jenis_koleksi || null,
            b.link_ebook || null
          ]
        );
      }
      for (const e of (mockStore.data.eksemplar || [])) {
        await pool.query(
          `INSERT INTO eksemplar (id_eksemplar, id_buku, kode_eksemplar, kondisi, status_ketersediaan) VALUES (?, ?, ?, ?, ?)`,
          [e.id_eksemplar || newUuid(), e.id_buku, e.kode_eksemplar, e.kondisi || 'Baik', e.status_ketersediaan || 'Tersedia']
        );
      }
      console.log('   ✅ Seed Katalog Buku & Eksemplar (UUID) berhasil.');
    }

    console.log('🎉 Seeding database (UUID) Sistem Perpustakaan selesai dengan sempurna!');
  } catch (error) {
    console.error('❌ Gagal menjalankan seed:', error);
  }
}

if (require.main === module) {
  const { initDatabase } = require('./db');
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
