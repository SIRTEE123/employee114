// db.js
const mysql = require('mysql2/promise');

// ใช้ environment variables สำหรับ production
const db = mysql.createPool({
  host: process.env.DB_HOST,      // เช่น Render DB host
  user: process.env.DB_USER,      // เช่น Render DB user
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// ทดสอบการเชื่อมต่อ
db.getConnection()
  .then(conn => {
    console.log('✅ Connected to MySQL database');
    conn.release();
  })
  .catch(err => {
    console.error('❌ Database connection failed:', err);
  });

module.exports = db;
