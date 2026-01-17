import pool from './db.js';
import bcrypt from 'bcryptjs';

const User = {
    // Create new user
    async create(userData) {
        const hashedPassword = bcrypt.hashSync(userData.password, 8);

        const sql = `
      INSERT INTO users (username, email, password, role, created_at)
      VALUES (?, ?, ?, ?, NOW())
    `;

        const [result] = await pool.execute(sql, [
            userData.username,
            userData.email,
            hashedPassword,
            userData.role || 'User'
        ]);

        return result.insertId;
    },

    // Find user by email
    async findByEmail(email) {
        const sql = 'SELECT * FROM users WHERE email = ?';
        const [rows] = await pool.execute(sql, [email]);
        return rows[0];
    },

    // Find user by username
    async findByUsername(username) {
        const sql = 'SELECT * FROM users WHERE username = ?';
        const [rows] = await pool.execute(sql, [username]);
        return rows[0];
    },

    // Find user by ID
    async findById(userId) {
        const sql = 'SELECT user_id, username, email, role, created_at FROM users WHERE user_id = ?';
        const [rows] = await pool.execute(sql, [userId]);
        return rows[0];
    },

    // Get all users
    async findAll() {
        const sql = 'SELECT user_id, username, email, role, created_at FROM users ORDER BY created_at DESC';
        const [rows] = await pool.execute(sql);
        return rows;
    },

    // Compare password
    comparePassword(password, hashedPassword) {
        return bcrypt.compareSync(password, hashedPassword);
    },

    // Update user
    async update(userId, userData) {
        const sql = `
      UPDATE users 
      SET username = ?, email = ?, role = ?
      WHERE user_id = ?
    `;

        const [result] = await pool.execute(sql, [
            userData.username,
            userData.email,
            userData.role,
            userId
        ]);

        return result.affectedRows;
    },

    // Delete user
    async delete(userId) {
        const sql = 'DELETE FROM users WHERE user_id = ?';
        const [result] = await pool.execute(sql, [userId]);
        return result.affectedRows;
    }
};

export default User;
