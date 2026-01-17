import jwt from 'jsonwebtoken';
import authConfig from '../config/auth.config.js';
import User from '../models/user.model.js';

// Register new user
export const signup = async (req, res) => {
    try {
        const userId = await User.create({
            username: req.body.username,
            email: req.body.email,
            password: req.body.password,
            role: req.body.role || 'User'
        });

        res.status(201).send({
            message: 'User registered successfully!',
            user: {
                id: userId,
                username: req.body.username,
                email: req.body.email,
                role: req.body.role || 'User'
            }
        });
    } catch (error) {
        res.status(500).send({
            message: error.message || 'Some error occurred while creating the User.'
        });
    }
};

// Login user
export const signin = async (req, res) => {
    try {
        console.log('Login attempt for email:', req.body.email);

        const user = await User.findByEmail(req.body.email);

        if (!user) {
            console.log('User not found:', req.body.email);
            return res.status(404).send({
                message: 'User not found.'
            });
        }

        console.log('User found:', user.username, 'Role:', user.role);
        console.log('Comparing passwords...');

        const passwordIsValid = User.comparePassword(
            req.body.password,
            user.password
        );

        console.log('Password valid:', passwordIsValid);

        if (!passwordIsValid) {
            console.log('Invalid password for user:', user.username);
            return res.status(401).send({
                accessToken: null,
                message: 'Invalid Password!'
            });
        }

        const token = jwt.sign(
            {
                id: user.user_id,
                role: user.role
            },
            authConfig.secret,
            {
                expiresIn: authConfig.jwtExpiration
            }
        );

        console.log('Login successful for:', user.username);

        res.status(200).send({
            id: user.user_id,
            username: user.username,
            email: user.email,
            role: user.role,
            accessToken: token
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).send({
            message: error.message
        });
    }
};

// Get current user profile
export const me = async (req, res) => {
    try {
        const user = await User.findById(req.userId);

        if (!user) {
            return res.status(404).send({
                message: 'User not found.'
            });
        }

        res.status(200).send({
            id: user.user_id,
            username: user.username,
            email: user.email,
            role: user.role,
            created_at: user.created_at
        });
    } catch (error) {
        res.status(500).send({
            message: error.message
        });
    }
};
