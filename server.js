import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Import routes
import authRoutes from './routes/auth.routes.js';
import locomotiveRoutes from './routes/locomotive.routes.js';
import sensusRoutes from './routes/sensus.routes.js';
import userRoutes from './routes/user.routes.js';
import keretaRoutes from './routes/kereta.routes.js';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: '*', // In production, specify allowed origins
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to RailSensus API',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            locomotives: '/api/lokomotif',
            sensus: '/api/sensus',
            users: '/api/users',
            kereta: '/api/kereta'
        }
    });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/lokomotif', locomotiveRoutes);
app.use('/api/sensus', sensusRoutes);
app.use('/api/users', userRoutes);
app.use('/api/kereta', keretaRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : {}
    });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚂 RailSensus Server is running on port ${PORT}`);
    console.log(`📍 API Documentation: http://localhost:${PORT}/`);
});

export default app;
