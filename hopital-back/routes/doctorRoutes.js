import { Router } from 'express';
import { getAllDoctors, createDoctor, updateDoctor, deleteDoctor } from '../controllers/doctorController.js';
import { isAuthenticated, isAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

// Toutes les routes nécessitent une authentification et des droits admin
router.use(isAuthenticated);
router.use(isAdmin);

router.get('/', getAllDoctors);
router.post('/', createDoctor);
router.put('/:id', updateDoctor);
router.delete('/:id', deleteDoctor);

export default router;
