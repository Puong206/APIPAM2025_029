import express from 'express';
import * as authController from '../controllers/auth.controller.js';
import * as verifySignUp from '../middleware/verifySignUp.js';
import * as authJwt from '../middleware/authJwt.js';

const router = express.Router();

// Public routes
router.post(
    '/register',
    [
        verifySignUp.checkDuplicateUsername,
        verifySignUp.checkDuplicateEmail,
        verifySignUp.checkRolesExisted
    ],
    authController.signup
);

router.post('/login', authController.signin);

// Protected routes
router.get('/me', [authJwt.verifyToken], authController.me);

export default router;
