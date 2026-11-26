// Middleware Autentikasi, Hak Akses & Pencatatan Audit Trail Keamanan
const db = require('../database/db');

async function logSecurityEvent(req, user, role, action, status, reason) {
  try {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    await db.query(
      `INSERT INTO audit_log (ip_address, username, peran, aksi, status, keterangan)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [ip, user, role, action, status, reason]
    );
  } catch (err) {
    console.error('Audit log error:', err);
  }
}

function isAuthenticated(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }

  // Jika akun siswa mencoba membuka rute internal admin
  if (req.session && req.session.student) {
    const student = req.session.student;
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    const incidentCode = `SEC-403-${Date.now().toString().slice(-6)}`;
    const timestamp = new Date().toLocaleString('id-ID');

    logSecurityEvent(
      req,
      student.nisn || student.nomor_anggota,
      'Siswa',
      'AKSES_ADMIN_DITOLAK',
      'DITOLAK_403',
      `Siswa mencoba mengakses area manajemen staf di: ${req.originalUrl}`
    );

    return res.status(403).render('dashboard/403', {
      layout: false,
      title: '403 - Akses Ditolak | SMAN 5 Kupang',
      targetUrl: req.originalUrl,
      timestamp,
      clientIp: ip,
      userIdentifier: `${student.nama} (NISN: ${student.nisn || student.nomor_anggota})`,
      statusAkses: 'DITOLAK (Bukan Petugas Perpustakaan)',
      incidentCode
    });
  }

  req.flash('error_msg', 'Silakan masuk sebagai petugas perpustakaan untuk mengakses area internal.');
  return res.redirect('/auth/login');
}

function hasRole(roles) {
  return (req, res, next) => {
    if (!req.session || !req.session.user) {
      req.flash('error_msg', 'Akses ditolak. Silakan login terlebih dahulu.');
      return res.redirect('/auth/login');
    }
    const userRole = req.session.user.peran;
    if (roles.includes(userRole)) {
      return next();
    }

    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    const incidentCode = `ROLE-403-${Date.now().toString().slice(-6)}`;
    const timestamp = new Date().toLocaleString('id-ID');

    logSecurityEvent(
      req,
      req.session.user.username,
      userRole,
      'OTORISASI_PERAN_DITOLAK',
      'DITOLAK_403',
      `Peran "${userRole}" tidak memiliki izin membuka rute khusus ${roles.join('/')}: ${req.originalUrl}`
    );

    return res.status(403).render('dashboard/403', {
      layout: false,
      title: '403 - Hak Akses Terbatas | SMAN 5 Kupang',
      targetUrl: req.originalUrl,
      timestamp,
      clientIp: ip,
      userIdentifier: `${req.session.user.nama} (${userRole})`,
      statusAkses: `DITOLAK (Memerlukan Hak Akses: ${roles.join(' atau ')})`,
      incidentCode
    });
  };
}

function redirectIfAuthenticated(req, res, next) {
  // Selalu izinkan akses ke halaman login agar pengguna bisa login sebagai Siswa / ganti akun kapan saja
  return next();
}

module.exports = {
  isAuthenticated,
  hasRole,
  redirectIfAuthenticated,
  logSecurityEvent
};
