import pool from './db.js';

const Vote = {
    // Create or update vote
    async createOrUpdate(voteData) {
        // Check if user already voted
        const checkSql = 'SELECT * FROM votes WHERE sensus_id = ? AND user_id = ?';
        const [existing] = await pool.execute(checkSql, [voteData.sensus_id, voteData.user_id]);

        if (existing.length > 0) {
            // Update existing vote
            const updateSql = 'UPDATE votes SET tipe_vote = ?, waktu_vote = NOW() WHERE sensus_id = ? AND user_id = ?';
            await pool.execute(updateSql, [voteData.tipe_vote, voteData.sensus_id, voteData.user_id]);
            return existing[0].vote_id;
        } else {
            // Create new vote
            const insertSql = `
        INSERT INTO votes (sensus_id, user_id, tipe_vote, waktu_vote)
        VALUES (?, ?, ?, NOW())
      `;
            const [result] = await pool.execute(insertSql, [
                voteData.sensus_id,
                voteData.user_id,
                voteData.tipe_vote
            ]);
            return result.insertId;
        }
    },

    // Get user's vote for a sensus
    async findUserVote(sensusId, userId) {
        const sql = 'SELECT * FROM votes WHERE sensus_id = ? AND user_id = ?';
        const [rows] = await pool.execute(sql, [sensusId, userId]);
        return rows[0];
    },

    // Get all votes for a sensus
    async findBySensus(sensusId) {
        const sql = `
      SELECT v.*, u.username
      FROM votes v
      LEFT JOIN users u ON v.user_id = u.user_id
      WHERE v.sensus_id = ?
      ORDER BY v.waktu_vote DESC
    `;
        const [rows] = await pool.execute(sql, [sensusId]);
        return rows;
    },

    // Delete vote
    async delete(sensusId, userId) {
        const sql = 'DELETE FROM votes WHERE sensus_id = ? AND user_id = ?';
        const [result] = await pool.execute(sql, [sensusId, userId]);
        return result.affectedRows;
    }
};

export default Vote;
