// ============================================
// MIDDLEWARES D'AUTHENTIFICATION
// ============================================
// Utilité: Sécurité - Vérifier qui peut accéder à quoi
// Utilisé par: Toutes les routes protégées

import { readJsonFile } from '../utils/fileHelper.js';

const USERS_FILE = 'users.json';

// ============================================
// MIDDLEWARE 1: VÉRIFIER SI CONNECTÉ
// ============================================
// Utilité: Vérifie que l'utilisateur a un token valide
// Utilisé sur: Toutes les routes protégées
export const isAuthenticated = (req, res, next) => {
  // Récupérer le header Authorization (ex: "Bearer admin-001")
  const authHeader = req.headers.authorization;

  // Si pas de header, l'utilisateur n'est pas connecté
  if (!authHeader) {
    return res.status(401).json({ 
      success: false, 
      message: 'Token d\'authentification manquant' 
    });
  }

  // Extraire le token (enlever "Bearer " si présent)
  // "Bearer admin-001" → "admin-001"
  const token = authHeader.startsWith('Bearer ') 
    ? authHeader.substring(7) 
    : authHeader;

  // Lire tous les utilisateurs
  const users = readJsonFile(USERS_FILE);
  
  // Chercher l'utilisateur avec cet ID (le token = userId)
  const user = users.find(u => u.id === token);

  // Si l'utilisateur n'existe pas, token invalide
  if (!user) {
    return res.status(401).json({ 
      success: false, 
      message: 'Token invalide ou utilisateur non trouvé' 
    });
  }

  // Ajouter l'utilisateur à la requête pour l'utiliser dans les contrôleurs
  // Maintenant on peut faire: req.user.role, req.user.name, etc.
  req.user = user;
  
  // Passer au middleware/contrôleur suivant
  next();
};

// ============================================
// MIDDLEWARE 2: VÉRIFIER SI ADMIN
// ============================================
// Utilité: Vérifie que l'utilisateur est admin
// Utilisé sur: Routes admin uniquement (ex: créer/supprimer docteurs)
export const isAdmin = (req, res, next) => {
  // Si pas d'utilisateur dans req, c'est qu'il n'est pas authentifié
  if (!req.user) {
    return res.status(401).json({ 
      success: false, 
      message: 'Authentification requise' 
    });
  }

  // Vérifier si le rôle est "admin"
  if (req.user.role !== 'admin') {
    return res.status(403).json({ 
      success: false, 
      message: 'Accès refusé. Droits administrateur requis.' 
    });
  }

  // Si admin, passer au contrôleur suivant
  next();
};

// ============================================
// MIDDLEWARE 3: VÉRIFIER RÔLES MULTIPLES
// ============================================
// Utilité: Vérifie que l'utilisateur a UN des rôles autorisés
// Exemple: hasRole('admin', 'reception') → admin OU reception peuvent accéder
export const hasRole = (...roles) => {
  return (req, res, next) => {
    // Vérifier si authentifié
    if (!req.user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Authentification requise' 
      });
    }

    // Vérifier si le rôle de l'utilisateur est dans la liste autorisée
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        message: `Accès refusé. Rôle requis: ${roles.join(' ou ')}` 
      });
    }

    // Si rôle autorisé, passer au contrôleur
    next();
  };
};
