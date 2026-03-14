import { fetchWithAuth } from '../utils/apiHelper';

export const logService = {
  async getAllLogs() {
    try {
      const response = await fetchWithAuth('/logs');
      const data = await response.json();
      
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la récupération des logs');
      }
      
      return data.logs;
    } catch (error) {
      console.error('Erreur getAllLogs:', error);
      throw error;
    }
  },

  async createLog(logData) {
    try {
      const response = await fetchWithAuth('/logs', {
        method: 'POST',
        body: JSON.stringify(logData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la création du log');
      }

      return data.log;
    } catch (error) {
      console.error('Erreur createLog:', error);
      throw error;
    }
  },

  async deleteLogs() {
    try {
      const response = await fetchWithAuth('/logs', {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la suppression des logs');
      }

      return data;
    } catch (error) {
      console.error('Erreur deleteLogs:', error);
      throw error;
    }
  }
};
