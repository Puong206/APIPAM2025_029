import jwt from 'jsonwebtoken';
import authConfig from '../config/auth.config.js';
import User from '../models/user.model.js';

// Verify Token
export const verifyToken = (req, res, next) => {
    let token = req.headers['x-access-token'];

    if (!token) {
        return res.status(403).send({
            message: 'Ga ada token!'
        });
    }

    jwt.verify(token, authConfig.secret, (err, decoded) => {
        if (err) {
            return res.status(401).send({
                message: 'Hayooo! Invalid token.'
            });
        }
        req.userId = decoded.id;
        req.userRole = decoded.role;
        next();
    });
};

// Check if user is Admin
export const isAdmin = async (req, res, next) => {
    try {
        const user = await User.findById(req.userId);

        if (!user) {
            return res.status(404).send({
                message: 'User nggak ketemu.'
            });
        }

        if (user.role === 'Admin') {
            next();
            return;
        }

        res.status(403).send({
            message: 'Yang Admin-Admin Aja!'
        });
    } catch (error) {
        res.status(500).send({
            message: error.message
        });
    }
};

// Optional token verification (for public/private content)
export const verifyTokenOptional = (req, res, next) => {
    let token = req.headers['x-access-token'];

    if (!token) {
        req.userId = null;
        next();
        return;
    }

    jwt.verify(token, authConfig.secret, (err, decoded) => {
        if (err) {
            req.userId = null;
        } else {
            req.userId = decoded.id;
            req.userRole = decoded.role;
        }
        next();
    });
};
