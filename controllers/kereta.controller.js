import Kereta from '../models/kereta.model.js';

// Create kereta (Admin only)
export const create = async (req, res) => {
    try {
        // Check if kereta with same name exists
        const existing = await Kereta.findByNama(req.body.nama_ka);
        if (existing) {
            return res.status(400).send({
                message: 'Kereta with this name already exists!'
            });
        }

        const kaId = await Kereta.create(req.body);

        res.status(201).send({
            message: 'Kereta created successfully!',
            ka_id: kaId
        });
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error creating kereta.'
        });
    }
};

// Get all kereta
export const findAll = async (req, res) => {
    try {
        const kereta = await Kereta.findAll();
        res.status(200).send(kereta);
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error retrieving kereta.'
        });
    }
};

// Search kereta
export const search = async (req, res) => {
    try {
        const query = req.query.q;

        if (!query) {
            return res.status(400).send({
                message: 'Search query is required!'
            });
        }

        const results = await Kereta.search(query);
        res.status(200).send(results);
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error searching kereta.'
        });
    }
};

// Get kereta by ID
export const findOne = async (req, res) => {
    try {
        const kereta = await Kereta.findById(req.params.id);

        if (!kereta) {
            return res.status(404).send({
                message: 'Kereta not found with id ' + req.params.id
            });
        }

        res.status(200).send(kereta);
    } catch (error) {
        res.status(500).send({
            message: 'Error retrieving kereta with id ' + req.params.id
        });
    }
};

// Update kereta (Admin only)
export const update = async (req, res) => {
    try {
        const affectedRows = await Kereta.update(req.params.id, req.body);

        if (affectedRows === 0) {
            return res.status(404).send({
                message: 'Kereta not found with id ' + req.params.id
            });
        }

        res.status(200).send({
            message: 'Kereta updated successfully!'
        });
    } catch (error) {
        res.status(500).send({
            message: 'Error updating kereta with id ' + req.params.id
        });
    }
};

// Delete kereta (Admin only)
export const deleteOne = async (req, res) => {
    try {
        const affectedRows = await Kereta.delete(req.params.id);

        if (affectedRows === 0) {
            return res.status(404).send({
                message: 'Kereta not found with id ' + req.params.id
            });
        }

        res.status(200).send({
            message: 'Kereta deleted successfully!'
        });
    } catch (error) {
        res.status(500).send({
            message: 'Error deleting kereta with id ' + req.params.id
        });
    }
};

// Get kereta statistics
export const getStatistics = async (req, res) => {
    try {
        const stats = await Kereta.getStatistics();
        res.status(200).send(stats);
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error retrieving statistics.'
        });
    }
};
