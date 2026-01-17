import Sensus from '../models/sensus.model.js';
import Vote from '../models/vote.model.js';

// Create sensus
export const create = async (req, res) => {
    try {
        // Validation: ka_id is now REQUIRED
        if (!req.body.ka_id) {
            return res.status(400).send({
                message: 'ka_id is required! Sensus harus mencatat lokomotif yang sedang menarik kereta.'
            });
        }

        const sensusData = {
            user_id: req.userId,
            loko_id: req.body.loko_id,
            ka_id: req.body.ka_id  // ⚠️ Now required (no null)
        };

        const sensusId = await Sensus.create(sensusData);

        res.status(201).send({
            message: 'Sensus created successfully!',
            sensus_id: sensusId
        });
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error creating sensus.'
        });
    }
};

// Get all sensus with pagination
export const findAll = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;

        const sensuses = await Sensus.findAll(page, limit);

        res.status(200).send(sensuses);
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error retrieving sensus.'
        });
    }
};

// Get sensus by ID
export const findOne = async (req, res) => {
    try {
        const sensus = await Sensus.findById(req.params.id);

        if (!sensus) {
            return res.status(404).send({
                message: 'Sensus not found with id ' + req.params.id
            });
        }

        res.status(200).send(sensus);
    } catch (error) {
        res.status(500).send({
            message: 'Error retrieving sensus with id ' + req.params.id
        });
    }
};

// Get user's sensus
export const findMyensus = async (req, res) => {
    try {
        const sensuses = await Sensus.findByUser(req.userId);

        res.status(200).send(sensuses);
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error retrieving your sensus.'
        });
    }
};

// Update sensus (only by owner)
export const update = async (req, res) => {
    try {
        const sensus = await Sensus.findById(req.params.id);

        if (!sensus) {
            return res.status(404).send({
                message: 'Sensus not found with id ' + req.params.id
            });
        }

        // Check if user is owner
        if (sensus.user_id !== req.userId && req.userRole !== 'Admin') {
            return res.status(403).send({
                message: 'You can only update your own sensus!'
            });
        }

        const affectedRows = await Sensus.update(req.params.id, req.body);

        res.status(200).send({
            message: 'Sensus updated successfully!'
        });
    } catch (error) {
        res.status(500).send({
            message: 'Error updating sensus with id ' + req.params.id
        });
    }
};

// Delete sensus (only by owner or admin)
export const deleteOne = async (req, res) => {
    try {
        const sensus = await Sensus.findById(req.params.id);

        if (!sensus) {
            return res.status(404).send({
                message: 'Sensus not found with id ' + req.params.id
            });
        }

        // Check if user is owner or admin
        if (sensus.user_id !== req.userId && req.userRole !== 'Admin') {
            return res.status(403).send({
                message: 'You can only delete your own sensus!'
            });
        }

        const affectedRows = await Sensus.delete(req.params.id);

        res.status(200).send({
            message: 'Sensus deleted successfully!'
        });
    } catch (error) {
        res.status(500).send({
            message: 'Error deleting sensus with id ' + req.params.id
        });
    }
};

// Vote on sensus
export const vote = async (req, res) => {
    try {
        const { tipe_vote } = req.body; // Accept 'valid'/'invalid' or 'Valid'/'Invalid'

        // Normalize to capitalized format
        const normalizedVote = tipe_vote.charAt(0).toUpperCase() + tipe_vote.slice(1).toLowerCase();

        if (!['Valid', 'Invalid'].includes(normalizedVote)) {
            return res.status(400).send({
                message: 'Invalid vote type. Use valid or invalid'
            });
        }

        const voteData = {
            sensus_id: req.params.id,
            user_id: req.userId,
            tipe_vote: normalizedVote  // Store as 'Valid' or 'Invalid'
        };

        await Vote.createOrUpdate(voteData);

        // Recalculate trust score
        const trustScore = await Sensus.calculateTrustScore(req.params.id);

        res.status(200).send({
            message: 'Vote recorded successfully!',
            trust_score: trustScore
        });
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error recording vote.'
        });
    }
};

// Remove vote
export const removeVote = async (req, res) => {
    try {
        await Vote.delete(req.params.id, req.userId);

        // Recalculate trust score
        const trustScore = await Sensus.calculateTrustScore(req.params.id);

        res.status(200).send({
            message: 'Vote removed successfully!',
            trust_score: trustScore
        });
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error removing vote.'
        });
    }
};
