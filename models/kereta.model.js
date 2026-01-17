import pool from './db.js';

const Kereta = {
    // Create new kereta
    async create(keretaData) {
        const sql = `
      INSERT INTO kereta (nama_ka, nomor_ka)
      VALUES (?, ?)
    `;

        const [result] = await pool.execute(sql, [
            keretaData.nama_ka,
            keretaData.nomor_ka
        ]);

        return result.insertId;
    },

    // Find kereta by ID
    async findById(kaId) {
        const sql = 'SELECT * FROM kereta WHERE ka_id = ?';
        const [rows] = await pool.execute(sql, [kaId]);
        return rows[0];
    },

    // Find kereta by nama
    async findByNama(namaKa) {
        const sql = 'SELECT * FROM kereta WHERE nama_ka = ?';
        const [rows] = await pool.execute(sql, [namaKa]);
        return rows[0];
    },

    // Get all kereta
    async findAll() {
        const sql = 'SELECT * FROM kereta ORDER BY ka_id DESC';
        const [rows] = await pool.execute(sql);
        return rows;
    },

    // Search kereta
    async search(query) {
        const sql = `
      SELECT * FROM kereta 
      WHERE nama_ka LIKE ? OR nomor_ka LIKE ?
      ORDER BY ka_id DESC
    `;
        const searchPattern = `%${query}%`;
        const [rows] = await pool.execute(sql, [searchPattern, searchPattern]);
        return rows;
    },

    // Update kereta
    async update(kaId, keretaData) {
        const sql = `
      UPDATE kereta 
      SET nama_ka = ?, nomor_ka = ?
      WHERE ka_id = ?
    `;

        const [result] = await pool.execute(sql, [
            keretaData.nama_ka,
            keretaData.nomor_ka,
            kaId
        ]);

        return result.affectedRows;
    },

    // Delete kereta
    async delete(kaId) {
        const sql = 'DELETE FROM kereta WHERE ka_id = ?';
        const [result] = await pool.execute(sql, [kaId]);
        return result.affectedRows;
    },

    // Get kereta statistics
    async getStatistics() {
        const sql = 'SELECT COUNT(*) as total FROM kereta';
        const [rows] = await pool.execute(sql);
        return rows[0];
    }
};

export default Kereta;
