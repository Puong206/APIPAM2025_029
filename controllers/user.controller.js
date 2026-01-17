import User from '../models/user.model.js';

// Get all users (Admin only)
export const findAll = async (req, res) => {
    try {
        const users = await User.findAll();
        res.status(200).send(users);
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error retrieving users.'
        });
    }
};

// Get user by ID (Admin only)
export const findOne = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).send({
                message: 'User not found with id ' + req.params.id
            });
        }

        res.status(200).send(user);
    } catch (error) {
        res.status(500).send({
            message: 'Error retrieving user with id ' + req.params.id
        });
    }
};

// Update user (Admin only - change role, etc)
export const update = async (req, res) => {
    try {
        const affectedRows = await User.update(req.params.id, req.body);

        if (affectedRows === 0) {
            return res.status(404).send({
                message: 'User not found with id ' + req.params.id
            });
        }

        res.status(200).send({
            message: 'User updated successfully!'
        });
    } catch (error) {
        res.status(500).send({
            message: 'Error updating user with id ' + req.params.id
        });
    }
};

// Delete user (Admin only)
export const deleteOne = async (req, res) => {
    try {
        // Prevent admin from deleting themselves
        if (req.params.id == req.userId) {
            return res.status(400).send({
                message: 'You cannot delete your own account!'
            });
        }

        const affectedRows = await User.delete(req.params.id);

        if (affectedRows === 0) {
            return res.status(404).send({
                message: 'User not found with id ' + req.params.id
            });
        }

        res.status(200).send({
            message: 'User deleted successfully!'
        });
    } catch (error) {
        res.status(500).send({
            message: 'Error deleting user with id ' + req.params.id
        });
    }
};

// Get user statistics
export const getStatistics = async (req, res) => {
    try {
        const totalUsers = await User.findAll();
        const users = totalUsers.filter(u => u.role === 'User').length;

        res.status(200).send({
            total_users: users  // Hanya user biasa, admin tidak dihitung
        });
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Error retrieving statistics.'
        });
    }
};
