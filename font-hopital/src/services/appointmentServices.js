import { fetchWithAuth } from '../utils/apiHelper';

export const appointmentService = {
  async getAllAppointments() {
    try {
      const response = await fetchWithAuth('/appointments');
      const data = await response.json();
      
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la récupération des rendez-vous');
      }
      
      return data.appointments;
    } catch (error) {
      console.error('Erreur getAllAppointments:', error);
      throw error;
    }
  },

  async createAppointment(appointmentData) {
    try {
      const response = await fetchWithAuth('/appointments', {
        method: 'POST',
        body: JSON.stringify(appointmentData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la création du rendez-vous');
      }

      return data.appointment;
    } catch (error) {
      console.error('Erreur createAppointment:', error);
      throw error;
    }
  },

  async updateAppointment(id, appointmentData) {
    try {
      const response = await fetchWithAuth(`/appointments/${id}`, {
        method: 'PUT',
        body: JSON.stringify(appointmentData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la mise à jour du rendez-vous');
      }

      return data.appointment;
    } catch (error) {
      console.error('Erreur updateAppointment:', error);
      throw error;
    }
  },

  async deleteAppointment(id) {
    try {
      const response = await fetchWithAuth(`/appointments/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la suppression du rendez-vous');
      }

      return data;
    } catch (error) {
      console.error('Erreur deleteAppointment:', error);
      throw error;
    }
  }
};
