import express from 'express';
import * as sensusController from '../controllers/sensus.controller.js';
import * as authJwt from '../middleware/authJwt.js';

const router = express.Router();

// Public routes
router.get('/', sensusController.findAll);
router.get('/:id', sensusController.findOne);

// Protected routes (Authenticated users)
router.post('/', [authJwt.verifyToken], sensusController.create);
router.put('/:id', [authJwt.verifyToken], sensusController.update);
router.delete('/:id', [authJwt.verifyToken], sensusController.deleteOne);

// Voting routes
router.post('/:id/vote', [authJwt.verifyToken], sensusController.vote);
router.delete('/:id/vote', [authJwt.verifyToken], sensusController.removeVote);

export default router;
