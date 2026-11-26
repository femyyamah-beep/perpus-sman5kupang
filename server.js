const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const expressLayouts = require('express-ejs-layouts');
const methodOverride = require('method-override');
const path = require('path');
require('dotenv').config();

const { initDatabase } = require('./database/db');

// Inisialisasi Express
const app = express();
const PORT = process.env.PORT || 3000;
app.set('trust proxy', 1);

// Middleware Body Parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

// Folder Statis (CSS, JS, Gambar, Uploads)
app.use(express.static(path.join(__dirname, 'public')));

// Template Engine EJS & Layouts
app.use(expressLayouts);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layouts/main');

// Session & Flash Messages
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'sma5kupang_library_secret_key_2026',
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 // 24 jam
    }
  })
);
app.use(flash());

// Global Variables untuk Views
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  res.locals.currentStudent = req.session.student || null;
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  res.locals.currentPath = req.path;
  res.locals.appName = 'SIM Perpustakaan SMA 5 Kupang';
  next();
});

// Import Routes
const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const bukuRoutes = require('./routes/bukuRoutes');
const anggotaRoutes = require('./routes/anggotaRoutes');
const sirkulasiRoutes = require('./routes/sirkulasiRoutes');
const reservasiRoutes = require('./routes/reservasiRoutes');
const kunjunganRoutes = require('./routes/kunjunganRoutes');
const ulasanRoutes = require('./routes/ulasanRoutes');
const notifikasiRoutes = require('./routes/notifikasiRoutes');
const laporanRoutes = require('./routes/laporanRoutes');
const petugasRoutes = require('./routes/petugasRoutes');
const portalRoutes = require('./routes/portalRoutes');
const pinjamKelasRoutes = require('./routes/pinjamKelasRoutes');

// Daftarkan Routes
app.get('/login', (req, res) => res.redirect('/auth/login'));
app.get('/logout', (req, res) => { req.session.destroy(() => { res.clearCookie('connect.sid'); res.redirect('/auth/login'); }); });
app.use('/auth', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/buku', bukuRoutes);
app.use('/anggota', anggotaRoutes);
app.use('/sirkulasi/paket-kelas', pinjamKelasRoutes);
app.use('/sirkulasi', sirkulasiRoutes);
app.use('/reservasi', reservasiRoutes);
app.use('/kunjungan', kunjunganRoutes);
app.use('/ulasan', ulasanRoutes);
app.use('/notifikasi', notifikasiRoutes);
app.use('/laporan', laporanRoutes);
app.use('/petugas', petugasRoutes);
app.use('/portal', portalRoutes);

// Root route: jika sudah login ke dashboard, jika belum ke portal publik
app.get('/', (req, res) => {
  if (req.session && req.session.user) {
    return res.redirect('/dashboard');
  }
  return res.redirect('/portal');
});

// 404 Handler
app.use((req, res) => {
  res.status(404).render('dashboard/404', {
    layout: false,
    title: '404 - Halaman Tidak Ditemukan'
  });
});

// Start Server
async function startServer() {
  console.log('⏳ Memulai inisialisasi database MySQL...');
  await initDatabase();

  app.listen(PORT, '0.0.0.0', () => {
    const os = require('os');
    const interfaces = os.networkInterfaces();
    let localIp = '127.0.0.1';
    for (const name of Object.keys(interfaces)) {
      for (const iface of interfaces[name]) {
        if (iface.family === 'IPv4' && !iface.internal) {
          localIp = iface.address;
          break;
        }
      }
    }

    console.log('================================================================');
    console.log(`🚀 Sistem Perpustakaan SMA Negeri 5 Kupang BERJALAN (OFFLINE / LAN)!`);
    console.log(`💻 Akses di Komputer Ini (Server): http://localhost:${PORT}`);
    console.log(`📡 Akses Komputer Lain / HP Siswa (WiFi Sekolah): http://${localIp}:${PORT}`);
    console.log(`📚 Portal Siswa (OPAC): http://${localIp}:${PORT}/portal`);
    console.log(`🔐 Login Petugas/Admin: http://${localIp}:${PORT}/auth/login`);
    console.log(`   (Username: admin | Password: admin123)`);
    console.log('================================================================');
  });
}

// Jalankan server jika dijalankan langsung (Lokal / LAN / VPS)
if (require.main === module && !process.env.VERCEL) {
  startServer();
} else {
  initDatabase();
}

module.exports = app;
