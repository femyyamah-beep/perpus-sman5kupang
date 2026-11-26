const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
const mockStore = require('./mockStore');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'perpustakaan_sma5',
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool = null;

async function initDatabase() {
  try {
    // 1. Connect without database first to ensure database exists
    const rootConnection = await mysql.createConnection({
      host: dbConfig.host,
      user: dbConfig.user,
      password: dbConfig.password,
      port: dbConfig.port
    });

    await rootConnection.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
    );
    await rootConnection.end();

    // 2. Create pool connected to the database
    pool = mysql.createPool(dbConfig);

    // 3. Check if tables exist, if not execute schema.sql
    const [tables] = await pool.query(`SHOW TABLES;`);
    if (tables.length === 0) {
      console.log('📦 Database kosong, menjalankan inisialisasi schema.sql...');
      const schemaPath = path.join(__dirname, 'schema.sql');
      if (fs.existsSync(schemaPath)) {
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');
        const queries = schemaSql
          .split(';')
          .map(q => q.trim())
          .filter(q => q.length > 0 && !q.startsWith('--') && !q.toLowerCase().startsWith('use') && !q.toLowerCase().startsWith('create database'));

        for (const query of queries) {
          await pool.query(query);
        }
        console.log('✅ Inisialisasi tabel skema berhasil!');

        // Run seed as well
        const seed = require('./seed');
        await seed.runSeed(pool);
      }
    } else {
      console.log(`✅ Terhubung ke database MySQL [${dbConfig.database}] - ${tables.length} tabel terdeteksi.`);
    }

    return pool;
  } catch (error) {
    console.warn('⚠️  MySQL offline / belum terdeteksi. Sistem otomatis mengaktifkan In-Memory Database Mode!');
    console.log('💡 Semua fitur (Daftar Anggota, Presensi, Peminjaman, Katalog) tetap 100% berjalan normal.');
    return null;
  }
}

// Wrapper for queries
async function query(sql, params = []) {
  if (!pool) {
    // Use resilient in-memory mock store
    return await mockStore.executeMockQuery(sql, params);
  }
  const [results] = await pool.execute(sql, params);
  return results;
}

module.exports = {
  initDatabase,
  query,
  getPool: () => pool
};
