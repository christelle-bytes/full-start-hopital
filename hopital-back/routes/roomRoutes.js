import { Router } from 'express';
import { getAllRooms, createRoom, updateRoom, deleteRoom } from '../controllers/roomController.js';
import { isAuthenticated, hasRole } from '../middlewares/authMiddleware.js';

const router = Router();

// Toutes les routes nécessitent une authentification
router.use(isAuthenticated);

// Admin et réceptionniste peuvent gérer les chambres
router.get('/', hasRole('admin', 'receptionist'), getAllRooms);
router.post('/', hasRole('admin', 'receptionist'), createRoom);
router.put('/:id', hasRole('admin', 'receptionist'), updateRoom);
router.delete('/:id', hasRole('admin', 'receptionist'), deleteRoom);

export default router;
