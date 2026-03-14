// ============================================
// API HELPER - REQUÊTES AUTHENTIFIÉES
// ============================================
// Utilité: Ajouter automatiquement le token à toutes les requêtes
// Utilisé par: Tous les services (userServices, doctorServices, etc.)

import { API_BASE_URL } from '../config/api';

// ============================================
// FONCTION 1: RÉCUPÉRER LE TOKEN
// ============================================
// Utilité: Obtenir l'ID de l'utilisateur connecté (utilisé comme token)
export const getAuthToken = () => {
  // Récupérer l'utilisateur depuis localStorage
  const user = JSON.parse(localStorage.getItem('hospital_user'));
  
  // Retourner son ID (ou null si pas connecté)
  // user?.id → syntaxe optionnelle: si user existe, retourne user.id, sinon undefined
  return user?.id || null;
};

// ============================================
// FONCTION 2: REQUÊTE AVEC AUTHENTIFICATION
// ============================================
// Utilité: Faire une requête fetch avec le token automatiquement ajouté
// Exemple: fetchWithAuth('/auth/users') → GET http://localhost:3002/api/auth/users
export const fetchWithAuth = async (url, options = {}) => {
  // Récupérer le token
  const token = getAuthToken();
  
  // Préparer les headers
  const headers = {
    'Content-Type': 'application/json', // On envoie du JSON
    ...(options.headers || {}), // Ajouter les headers personnalisés si fournis
  };

  // Si l'utilisateur est connecté, ajouter le token
  if (token) {
    headers['Authorization'] = `Bearer ${token}`; // Format: "Bearer admin-001"
  }

  // Faire la requête
  // ${API_BASE_URL}${url} → http://localhost:3002/api + /auth/users
  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options, // Méthode (GET, POST, etc.), body, etc.
    headers, // Headers avec le token
  });

  return response;
};
