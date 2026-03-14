import { fetchWithAuth } from '../utils/apiHelper';

export const doctorService = {
  async getAllDoctors() {
    try {
      const response = await fetchWithAuth('/doctors');
      const data = await response.json();
      
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la récupération des docteurs');
      }
      
      return data.doctors;
    } catch (error) {
      console.error('Erreur getAllDoctors:', error);
      throw error;
    }
  },

  async createDoctor(doctorData) {
    try {
      const response = await fetchWithAuth('/doctors', {
        method: 'POST',
        body: JSON.stringify(doctorData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la création du docteur');
      }

      return data.doctor;
    } catch (error) {
      console.error('Erreur createDoctor:', error);
      throw error;
    }
  },

  async updateDoctor(id, doctorData) {
    try {
      const response = await fetchWithAuth(`/doctors/${id}`, {
        method: 'PUT',
        body: JSON.stringify(doctorData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la mise à jour du docteur');
      }

      return data.doctor;
    } catch (error) {
      console.error('Erreur updateDoctor:', error);
      throw error;
    }
  },

  async deleteDoctor(id) {
    try {
      const response = await fetchWithAuth(`/doctors/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la suppression du docteur');
      }

      return data;
    } catch (error) {
      console.error('Erreur deleteDoctor:', error);
      throw error;
    }
  }
};