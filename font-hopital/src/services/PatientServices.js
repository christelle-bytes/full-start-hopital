import { fetchWithAuth } from '../utils/apiHelper';

export const patientService = {
  async getPatients() {
    try {
      const response = await fetchWithAuth('/patients');
      const data = await response.json();
      
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la récupération des patients');
      }
      
      return data.patients;
    } catch (error) {
      console.error('Erreur getPatients:', error);
      throw error;
    }
  },

  async addPatient(patient) {
    try {
      const response = await fetchWithAuth('/patients', {
        method: 'POST',
        body: JSON.stringify(patient)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la création du patient');
      }

      return data.patient;
    } catch (error) {
      console.error('Erreur addPatient:', error);
      throw error;
    }
  },

  async updatePatient(id, patientData) {
    try {
      const response = await fetchWithAuth(`/patients/${id}`, {
        method: 'PUT',
        body: JSON.stringify(patientData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la mise à jour du patient');
      }

      return data.patient;
    } catch (error) {
      console.error('Erreur updatePatient:', error);
      throw error;
    }
  },

  async deletePatient(id) {
    try {
      const response = await fetchWithAuth(`/patients/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la suppression du patient');
      }

      return data;
    } catch (error) {
      console.error('Erreur deletePatient:', error);
      throw error;
    }
  },

  async getPatientById(id) {
    try {
      const patients = await this.getPatients();
      return patients.find(p => String(p.id) === String(id));
    } catch (error) {
      console.error('Erreur getPatientById:', error);
      throw error;
    }
  }
};

// Export des fonctions pour compatibilité avec l'ancien code
export const getPatients = () => patientService.getPatients();
export const addPatient = (patient) => patientService.addPatient(patient);
export const modified = (patientData) => patientService.updatePatient(patientData.id, patientData);
export const deletePatient = (id) => patientService.deletePatient(id);
export const getPatientById = (id) => patientService.getPatientById(id);