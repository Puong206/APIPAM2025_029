import express from 'express';
import * as keretaController from '../controllers/kereta.controller.js';
import * as authJwt from '../middleware/authJwt.js';

const router = express.Router();

// Public routes
router.get('/', keretaController.findAll);
router.get('/search', keretaController.search);
router.get('/statistics', keretaController.getStatistics);
router.get('/:id', keretaController.findOne);

// Protected routes (Admin only for all CRUD operations)
router.post('/', [authJwt.verifyToken, authJwt.isAdmin], keretaController.create);
router.put('/:id', [authJwt.verifyToken, authJwt.isAdmin], keretaController.update);
router.delete('/:id', [authJwt.verifyToken, authJwt.isAdmin], keretaController.deleteOne);

export default router;
