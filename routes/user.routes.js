import express from 'express';
import * as userController from '../controllers/user.controller.js';
import * as authJwt from '../middleware/authJwt.js';

const router = express.Router();

// All routes are protected and admin-only
router.get('/', [authJwt.verifyToken, authJwt.isAdmin], userController.findAll);
router.get('/statistics', [authJwt.verifyToken, authJwt.isAdmin], userController.getStatistics);
router.get('/:id', [authJwt.verifyToken, authJwt.isAdmin], userController.findOne);
router.put('/:id', [authJwt.verifyToken, authJwt.isAdmin], userController.update);
router.delete('/:id', [authJwt.verifyToken, authJwt.isAdmin], userController.deleteOne);

export default router;
