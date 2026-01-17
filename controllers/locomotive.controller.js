import Locomotive from '../models/locomotive.model.js';

// Create locomotive (Admin only)
export const create = async (req, res) => {
    try {
        // Check if locomotive with same serial number exists
        const existing = await Locomotive.findByNomorSeri(req.body.nomor_seri);
        if (existing) {
            return res.status(400).send({
                message: 'Locomotive with this serial number already exists!'
            });
        }

        const lokoId = await Locomotive.create(req.body);

        res.status(201).send({
            message: 'Locomotive created successfully!',
            loko_id: lokoId
        });
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error creating locomotive.'
        });
    }
};

// Get all locomotives
export const findAll = async (req, res) => {
    try {
        const filters = {
            dipo_induk: req.query.dipo_induk,
            livery: req.query.livery,
            status: req.query.status
        };

        const locomotives = await Locomotive.findAll(filters);

        res.status(200).send(locomotives);
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error retrieving locomotives.'
        });
    }
};

// Search locomotives
export const search = async (req, res) => {
    try {
        const query = req.query.q;

        if (!query) {
            return res.status(400).send({
                message: 'Search query is required!'
            });
        }

        const results = await Locomotive.search(query);

        res.status(200).send(results);
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error searching locomotives.'
        });
    }
};

// Get locomotive by ID
export const findOne = async (req, res) => {
    try {
        const locomotive = await Locomotive.findById(req.params.id);

        if (!locomotive) {
            return res.status(404).send({
                message: 'Locomotive not found with id ' + req.params.id
            });
        }

        res.status(200).send(locomotive);
    } catch (error) {
        res.status(500).send({
            message: 'Error retrieving locomotive with id ' + req.params.id
        });
    }
};

// Update locomotive (Admin only)
export const update = async (req, res) => {
    try {
        const affectedRows = await Locomotive.update(req.params.id, req.body);

        if (affectedRows === 0) {
            return res.status(404).send({
                message: 'Locomotive not found with id ' + req.params.id
            });
        }

        res.status(200).send({
            message: 'Locomotive updated successfully!'
        });
    } catch (error) {
        res.status(500).send({
            message: 'Error updating locomotive with id ' + req.params.id
        });
    }
};

// Delete locomotive (Admin only)
export const deleteOne = async (req, res) => {
    try {
        const affectedRows = await Locomotive.delete(req.params.id);

        if (affectedRows === 0) {
            return res.status(404).send({
                message: 'Locomotive not found with id ' + req.params.id
            });
        }

        res.status(200).send({
            message: 'Locomotive deleted successfully!'
        });
    } catch (error) {
        res.status(500).send({
            message: 'Error deleting locomotive with id ' + req.params.id
        });
    }
};

// Get locomotive statistics
export const getStatistics = async (req, res) => {
    try {
        const stats = await Locomotive.getStatistics();

        res.status(200).send(stats);
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error retrieving statistics.'
        });
    }
};
