const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',          // isi kalau ada
  database: 'peminjaman',
  port: 3306
});

db.connect((err) => {
  if (err) {
    console.error('❌ Gagal koneksi MySQL:', err.message);
    return;
  }
  console.log('✅ MySQL terhubung');
});

module.exports = db;
