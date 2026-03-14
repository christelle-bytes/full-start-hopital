import { Router } from 'express';
import { getAllLogs, createLog, deleteLogs } from '../controllers/logController.js';
import { isAuthenticated, isAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

// Toutes les routes nécessitent une authentification
router.use(isAuthenticated);

// Seul l'admin peut voir et supprimer les logs
router.get('/', isAdmin, getAllLogs);
router.post('/', createLog); // Tous les utilisateurs authentifiés peuvent créer des logs
router.delete('/', isAdmin, deleteLogs);

export default router;
