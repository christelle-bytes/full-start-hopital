// ============================================
// ROUTES D'AUTHENTIFICATION
// ============================================
// Utilité: Définir les URLs pour la connexion et gestion des utilisateurs
// Préfixe: /api/auth (défini dans routes/index.js)

import { Router } from 'express';
import { login, getAllUsers, createUser, deleteUser } from '../controllers/authController.js';
import { isAuthenticated, isAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

// ============================================
// ROUTE PUBLIQUE (pas de middleware)
// ============================================
// POST /api/auth/login
// Utilité: Connexion - accessible à tous
router.post('/login', login);

// ============================================
// ROUTES PROTÉGÉES (admin uniquement)
// ============================================
// Middlewares appliqués:
// 1. isAuthenticated → Vérifie que l'utilisateur est connecté
// 2. isAdmin → Vérifie que l'utilisateur est admin

// GET /api/auth/users
// Utilité: Récupérer tous les utilisateurs
router.get('/users', isAuthenticated, isAdmin, getAllUsers);

// POST /api/auth/users
// Utilité: Créer un nouvel utilisateur
router.post('/users', isAuthenticated, isAdmin, createUser);

// DELETE /api/auth/users/:userId
// Utilité: Supprimer un utilisateur
router.delete('/users/:userId', isAuthenticated, isAdmin, deleteUser);

export default router;
