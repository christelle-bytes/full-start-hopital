import { fetchWithAuth } from '../utils/apiHelper';

export const receptionistService = {
  async getAllReceptionists() {
    try {
      const response = await fetchWithAuth('/receptionists');
      const data = await response.json();
      
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la récupération des réceptionnistes');
      }
      
      return data.receptionists;
    } catch (error) {
      console.error('Erreur getAllReceptionists:', error);
      throw error;
    }
  },

  async createReceptionist(receptionistData) {
    try {
      const response = await fetchWithAuth('/receptionists', {
        method: 'POST',
        body: JSON.stringify(receptionistData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la création du réceptionniste');
      }

      return data.receptionist;
    } catch (error) {
      console.error('Erreur createReceptionist:', error);
      throw error;
    }
  },

  async updateReceptionist(id, receptionistData) {
    try {
      const response = await fetchWithAuth(`/receptionists/${id}`, {
        method: 'PUT',
        body: JSON.stringify(receptionistData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la mise à jour du réceptionniste');
      }

      return data.receptionist;
    } catch (error) {
      console.error('Erreur updateReceptionist:', error);
      throw error;
    }
  },

  async deleteReceptionist(id) {
    try {
      const response = await fetchWithAuth(`/receptionists/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la suppression du réceptionniste');
      }

      return data;
    } catch (error) {
      console.error('Erreur deleteReceptionist:', error);
      throw error;
    }
  }
};
