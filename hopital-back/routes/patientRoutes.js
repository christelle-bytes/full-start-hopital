import { Router } from 'express';
import { getAllPatients, createPatient, updatePatient, deletePatient } from '../controllers/patientController.js';
import { isAuthenticated, hasRole } from '../middlewares/authMiddleware.js';

const router = Router();

// Toutes les routes nécessitent une authentification
router.use(isAuthenticated);

// Admin et réceptionniste peuvent gérer les patients
router.get('/', hasRole('admin', 'receptionist', 'doctor'), getAllPatients);
router.post('/', hasRole('admin', 'receptionist'), createPatient);
router.put('/:id', hasRole('admin', 'receptionist', 'doctor'), updatePatient);
router.delete('/:id', hasRole('admin', 'receptionist'), deletePatient);

export default router;
