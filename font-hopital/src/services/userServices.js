// ============================================
// SERVICE UTILISATEURS
// ============================================
// Utilité: Gérer les utilisateurs via l'API backend
// Utilisé par: Vues admin (Users.vue, DashboardReception.vue)

import { fetchWithAuth } from '../utils/apiHelper';

export const userService = {
  // ============================================
  // MÉTHODE 1: RÉCUPÉRER TOUS LES UTILISATEURS
  // ============================================
  // GET /api/auth/users
  // Retourne: Array d'utilisateurs
  async getAllUsers() {
    try {
      // Faire la requête avec authentification
      const response = await fetchWithAuth('/auth/users');
      
      // Convertir la réponse en JSON
      const data = await response.json();
      
      // Vérifier si la requête a réussi
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la récupération des utilisateurs');
      }
      
      // Retourner le tableau d'utilisateurs
      return data.users;
    } catch (error) {
      console.error('Erreur getAllUsers:', error);
      throw error; // Relancer l'erreur pour que la vue puisse la gérer
    }
  },

  // ============================================
  // MÉTHODE 2: CRÉER UN UTILISATEUR
  // ============================================
  // POST /api/auth/users
  // Paramètre: { username, password, name, role }
  // Retourne: Le nouvel utilisateur créé
  async createUser(userData) {
    try {
      const response = await fetchWithAuth('/auth/users', {
        method: 'POST', // Type de requête
        body: JSON.stringify(userData) // Convertir l'objet en JSON
      });

      const data = await response.json();

      // Vérifier si la création a réussi
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la création de l\'utilisateur');
      }

      // Retourner le nouvel utilisateur
      return data.user;
    } catch (error) {
      console.error('Erreur createUser:', error);
      throw error;
    }
  },

  // ============================================
  // MÉTHODE 3: SUPPRIMER UN UTILISATEUR
  // ============================================
  // DELETE /api/auth/users/:userId
  // Paramètre: userId (string)
  // Retourne: Confirmation de suppression
  async deleteUser(userId) {
    try {
      const response = await fetchWithAuth(`/auth/users/${userId}`, {
        method: 'DELETE' // Type de requête
      });

      const data = await response.json();

      // Vérifier si la suppression a réussi
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la suppression de l\'utilisateur');
      }

      // Retourner la confirmation
      return data;
    } catch (error) {
      console.error('Erreur deleteUser:', error);
      throw error;
    }
  }
};