import { Router } from 'express';
import { getAllAppointments, createAppointment, updateAppointment, deleteAppointment } from '../controllers/appointmentController.js';
import { isAuthenticated, hasRole } from '../middlewares/authMiddleware.js';

const router = Router();

// Toutes les routes nécessitent une authentification
router.use(isAuthenticated);

// Tous les rôles peuvent gérer les rendez-vous
router.get('/', getAllAppointments);
router.post('/', hasRole('admin', 'receptionist', 'doctor'), createAppointment);
router.put('/:id', hasRole('admin', 'receptionist', 'doctor'), updateAppointment);
router.delete('/:id', hasRole('admin', 'receptionist'), deleteAppointment);

export default router;
