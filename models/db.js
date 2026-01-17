import mysql from 'mysql2/promise';
import dbConfig from '../config/db.config.js';

// Create connection pool
const pool = mysql.createPool({
    host: dbConfig.HOST,
    user: dbConfig.USER,
    password: dbConfig.PASSWORD,
    database: dbConfig.DB,
    waitForConnections: true,
    connectionLimit: dbConfig.pool.max,
    queueLimit: 0
});

// Test connection
pool.getConnection()
    .then(connection => {
        console.log('✅ Berhasil terhubung ke database MySQL.');
        connection.release();
    })
    .catch(err => {
        console.error('❌ Tidak dapat terhubung ke database:', err.message);
    });

export default pool;
