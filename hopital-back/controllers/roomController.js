import { readJsonFile, writeJsonFile } from '../utils/fileHelper.js';

const ROOMS_FILE = 'rooms.json';

export const getAllRooms = (req, res) => {
  const rooms = readJsonFile(ROOMS_FILE);
  res.json({ success: true, rooms });
};

export const createRoom = (req, res) => {
  const rooms = readJsonFile(ROOMS_FILE);
  
  const newRoom = {
    id: `room-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };

  rooms.push(newRoom);
  writeJsonFile(ROOMS_FILE, rooms);

  res.status(201).json({ success: true, room: newRoom });
};

export const updateRoom = (req, res) => {
  const { id } = req.params;
  const rooms = readJsonFile(ROOMS_FILE);
  
  const index = rooms.findIndex(r => r.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Chambre non trouvée' });
  }

  rooms[index] = { ...rooms[index], ...req.body, updatedAt: new Date().toISOString() };
  writeJsonFile(ROOMS_FILE, rooms);

  res.json({ success: true, room: rooms[index] });
};

export const deleteRoom = (req, res) => {
  const { id } = req.params;
  let rooms = readJsonFile(ROOMS_FILE);
  
  const index = rooms.findIndex(r => r.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Chambre non trouvée' });
  }

  rooms.splice(index, 1);
  writeJsonFile(ROOMS_FILE, rooms);

  res.json({ success: true, message: 'Chambre supprimée' });
};
