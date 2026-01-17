import dotenv from 'dotenv';
dotenv.config();

export default {
    secret: process.env.JWT_SECRET || 'railsensus-secret-key-2024',
    jwtExpiration: process.env.JWT_EXPIRES_IN || '24h'
};
