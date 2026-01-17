import User from '../models/user.model.js';

// Check if username already exists
export const checkDuplicateUsername = async (req, res, next) => {
    try {
        const user = await User.findByUsername(req.body.username);

        if (user) {
            return res.status(400).send({
                message: 'Failed! Username is already in use!'
            });
        }

        next();
    } catch (error) {
        res.status(500).send({
            message: error.message
        });
    }
};

// Check if email already exists
export const checkDuplicateEmail = async (req, res, next) => {
    try {
        const user = await User.findByEmail(req.body.email);

        if (user) {
            return res.status(400).send({
                message: 'Failed! Email is already in use!'
            });
        }

        next();
    } catch (error) {
        res.status(500).send({
            message: error.message
        });
    }
};

// Check role validity
export const checkRolesExisted = (req, res, next) => {
    const ROLES = ['User', 'Admin'];

    if (req.body.role && !ROLES.includes(req.body.role)) {
        return res.status(400).send({
            message: `Failed! Role does not exist. Available roles: ${ROLES.join(', ')}`
        });
    }

    next();
};
