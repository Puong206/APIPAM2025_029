import pool from './db.js';

const Sensus = {
  // Create new sensus
  async create(sensusData) {
    const sql = `
      INSERT INTO sensus (user_id, loko_id, ka_id, waktu_sensus)
      VALUES (?, ?, ?, NOW())
    `;

    const [result] = await pool.execute(sql, [
      sensusData.user_id,
      sensusData.loko_id,
      sensusData.ka_id
    ]);

    return result.insertId;
  },

  // Find sensus by ID with details
  async findById(sensusId) {
    const sql = `
      SELECT 
        s.*,
        u.username, u.email,
        l.nomor_seri, l.dipo_induk, l.status,
        k.nama_ka, k.nomor_ka,
        (SELECT COUNT(*) FROM votes WHERE sensus_id = s.sensus_id AND tipe_vote = 'Valid') as valid_votes,
        (SELECT COUNT(*) FROM votes WHERE sensus_id = s.sensus_id AND tipe_vote = 'Invalid') as invalid_votes
      FROM sensus s
      LEFT JOIN users u ON s.user_id = u.user_id
      LEFT JOIN lokomotif l ON s.loko_id = l.loko_id
      LEFT JOIN kereta k ON s.ka_id = k.ka_id
      WHERE s.sensus_id = ?
    `;

    const [rows] = await pool.execute(sql, [sensusId]);
    return rows[0];
  },

  // Get all sensus with pagination
  async findAll(page = 1, limit = 20) {
    const offset = (page - 1) * limit;

    const sql = `
      SELECT 
        s.*,
        u.username,
        l.nomor_seri,
        k.nama_ka,
        (SELECT COUNT(*) FROM votes WHERE sensus_id = s.sensus_id AND tipe_vote = 'Valid') as valid_votes,
        (SELECT COUNT(*) FROM votes WHERE sensus_id = s.sensus_id AND tipe_vote = 'Invalid') as invalid_votes
      FROM sensus s
      LEFT JOIN users u ON s.user_id = u.user_id
      LEFT JOIN lokomotif l ON s.loko_id = l.loko_id
      LEFT JOIN kereta k ON s.ka_id = k.ka_id
      ORDER BY s.waktu_sensus DESC
      LIMIT ? OFFSET ?
    `;

    const [rows] = await pool.execute(sql, [limit, offset]);
    return rows;
  },

  // Get sensus by user
  async findByUser(userId) {
    const sql = `
      SELECT 
        s.*,
        l.nomor_seri,
        k.nama_ka,
        (SELECT COUNT(*) FROM votes WHERE sensus_id = s.sensus_id AND tipe_vote = 'Valid') as valid_votes,
        (SELECT COUNT(*) FROM votes WHERE sensus_id = s.sensus_id AND tipe_vote = 'Invalid') as invalid_votes
      FROM sensus s
      LEFT JOIN lokomotif l ON s.loko_id = l.loko_id
      LEFT JOIN kereta k ON s.ka_id = k.ka_id
      WHERE s.user_id = ?
      ORDER BY s.waktu_sensus DESC
    `;

    const [rows] = await pool.execute(sql, [userId]);
    return rows;
  },

  // Update sensus
  async update(sensusId, sensusData) {
    const sql = `
      UPDATE sensus 
      SET loko_id = ?, ka_id = ?
      WHERE sensus_id = ?
    `;

    const [result] = await pool.execute(sql, [
      sensusData.loko_id,
      sensusData.ka_id,
      sensusId
    ]);

    return result.affectedRows;
  },

  // Delete sensus
  async delete(sensusId) {
    // Delete votes first (foreign key constraint)
    await pool.execute('DELETE FROM votes WHERE sensus_id = ?', [sensusId]);

    const sql = 'DELETE FROM sensus WHERE sensus_id = ?';
    const [result] = await pool.execute(sql, [sensusId]);
    return result.affectedRows;
  },

  // Calculate trust score (as integer 0-10)
  async calculateTrustScore(sensusId) {
    const sql = `
      SELECT 
        (SELECT COUNT(*) FROM votes WHERE sensus_id = ? AND tipe_vote = 'Valid') as valid,
        (SELECT COUNT(*) FROM votes WHERE sensus_id = ? AND tipe_vote = 'Invalid') as invalid
    `;

    const [rows] = await pool.execute(sql, [sensusId, sensusId]);
    const { valid, invalid } = rows[0];

    const total = valid + invalid;
    if (total === 0) return 0;

    const score = Math.round((valid / total) * 10); // Round to integer

    // Update trust_score in database
    await pool.execute('UPDATE sensus SET trust_score = ? WHERE sensus_id = ?', [score, sensusId]);

    return score;
  }
};

export default Sensus;
