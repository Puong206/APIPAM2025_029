import pool from './db.js';

const Locomotive = {
    // Create new locomotive
    async create(lokoData) {
        const sql = `
      INSERT INTO lokomotif (nomor_seri, dipo_induk, status)
      VALUES (?, ?, ?)
    `;

        const [result] = await pool.execute(sql, [
            lokoData.nomor_seri,
            lokoData.dipo_induk,  // ⚠️ CHANGED: No || null (REQUIRED)
            lokoData.status || null
        ]);

        return result.insertId;
    },

    // Find locomotive by ID
    async findById(lokoId) {
        const sql = 'SELECT * FROM lokomotif WHERE loko_id = ?';
        const [rows] = await pool.execute(sql, [lokoId]);
        return rows[0];
    },

    // Find locomotive by serial number
    async findByNomorSeri(nomorSeri) {
        const sql = 'SELECT * FROM lokomotif WHERE nomor_seri = ?';
        const [rows] = await pool.execute(sql, [nomorSeri]);
        return rows[0];
    },

    // Get all locomotives
    async findAll(filters = {}) {
        let sql = 'SELECT * FROM lokomotif WHERE 1=1';
        const params = [];

        if (filters.dipo_induk) {
            sql += ' AND dipo_induk = ?';
            params.push(filters.dipo_induk);
        }

        if (filters.status) {
            sql += ' AND status = ?';
            params.push(filters.status);
        }

        sql += ' ORDER BY loko_id DESC';

        const [rows] = await pool.execute(sql, params);
        return rows;
    },

    // Search locomotives
    async search(query) {
        const sql = `
      SELECT * FROM lokomotif 
      WHERE nomor_seri LIKE ? OR dipo_induk LIKE ?
      ORDER BY loko_id DESC
    `;
        const searchPattern = `%${query}%`;
        const [rows] = await pool.execute(sql, [searchPattern, searchPattern]);
        return rows;
    },

    // Update locomotive
    async update(lokoId, lokoData) {
        const sql = `
      UPDATE lokomotif 
      SET nomor_seri = ?, dipo_induk = ?, status = ?
      WHERE loko_id = ?
    `;

        const [result] = await pool.execute(sql, [
            lokoData.nomor_seri,
            lokoData.dipo_induk,
            lokoData.status,
            lokoId
        ]);

        return result.affectedRows;
    },

    // Delete locomotive
    async delete(lokoId) {
        const sql = 'DELETE FROM lokomotif WHERE loko_id = ?';
        const [result] = await pool.execute(sql, [lokoId]);
        return result.affectedRows;
    },

    // Get locomotive statistics
    async getStatistics() {
        const sql = `
      SELECT 
        COUNT(*) as total,
        COUNT(DISTINCT dipo_induk) as total_dipo
      FROM lokomotif
    `;
        const [rows] = await pool.execute(sql);
        return rows[0];
    }
};

export default Locomotive;
