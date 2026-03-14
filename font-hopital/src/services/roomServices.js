import { fetchWithAuth } from '../utils/apiHelper';

export const roomService = {
  async getAllRooms() {
    try {
      const response = await fetchWithAuth('/rooms');
      const data = await response.json();
      
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la récupération des chambres');
      }
      
      return data.rooms;
    } catch (error) {
      console.error('Erreur getAllRooms:', error);
      throw error;
    }
  },

  async createRoom(roomData) {
    try {
      const response = await fetchWithAuth('/rooms', {
        method: 'POST',
        body: JSON.stringify(roomData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la création de la chambre');
      }

      return data.room;
    } catch (error) {
      console.error('Erreur createRoom:', error);
      throw error;
    }
  },

  async updateRoom(id, roomData) {
    try {
      const response = await fetchWithAuth(`/rooms/${id}`, {
        method: 'PUT',
        body: JSON.stringify(roomData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la mise à jour de la chambre');
      }

      return data.room;
    } catch (error) {
      console.error('Erreur updateRoom:', error);
      throw error;
    }
  },

  async deleteRoom(id) {
    try {
      const response = await fetchWithAuth(`/rooms/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la suppression de la chambre');
      }

      return data;
    } catch (error) {
      console.error('Erreur deleteRoom:', error);
      throw error;
    }
  }
};
