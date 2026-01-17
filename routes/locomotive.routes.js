import express from 'express';
import * as locomotiveController from '../controllers/locomotive.controller.js';
import * as authJwt from '../middleware/authJwt.js';

const router = express.Router();

// Public routes
router.get('/', locomotiveController.findAll);
router.get('/search', locomotiveController.search);
router.get('/statistics', locomotiveController.getStatistics);
router.get('/:id', locomotiveController.findOne);

// Protected routes (Admin only)
router.post('/', [authJwt.verifyToken, authJwt.isAdmin], locomotiveController.create);
router.put('/:id', [authJwt.verifyToken, authJwt.isAdmin], locomotiveController.update);
router.delete('/:id', [authJwt.verifyToken, authJwt.isAdmin], locomotiveController.deleteOne);

export default router;
