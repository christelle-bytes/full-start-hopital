import { Router } from 'express';
import { getAllReceptionists, createReceptionist, updateReceptionist, deleteReceptionist } from '../controllers/receptionistController.js';
import { isAuthenticated, isAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

// Toutes les routes nécessitent une authentification et des droits admin
router.use(isAuthenticated);
router.use(isAdmin);

router.get('/', getAllReceptionists);
router.post('/', createReceptionist);
router.put('/:id', updateReceptionist);
router.delete('/:id', deleteReceptionist);

export default router;
