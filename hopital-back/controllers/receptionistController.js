import { readJsonFile, writeJsonFile } from '../utils/fileHelper.js';

const RECEPTIONISTS_FILE = 'receptionists.json';

export const getAllReceptionists = (req, res) => {
  const receptionists = readJsonFile(RECEPTIONISTS_FILE);
  res.json({ success: true, receptionists });
};

export const createReceptionist = (req, res) => {
  const receptionists = readJsonFile(RECEPTIONISTS_FILE);
  
  const newReceptionist = {
    id: `rec-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };

  receptionists.push(newReceptionist);
  writeJsonFile(RECEPTIONISTS_FILE, receptionists);

  res.status(201).json({ success: true, receptionist: newReceptionist });
};

export const updateReceptionist = (req, res) => {
  const { id } = req.params;
  const receptionists = readJsonFile(RECEPTIONISTS_FILE);
  
  const index = receptionists.findIndex(r => r.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Réceptionniste non trouvé' });
  }

  receptionists[index] = { ...receptionists[index], ...req.body, updatedAt: new Date().toISOString() };
  writeJsonFile(RECEPTIONISTS_FILE, receptionists);

  res.json({ success: true, receptionist: receptionists[index] });
};

export const deleteReceptionist = (req, res) => {
  const { id } = req.params;
  let receptionists = readJsonFile(RECEPTIONISTS_FILE);
  
  const index = receptionists.findIndex(r => r.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Réceptionniste non trouvé' });
  }

  receptionists.splice(index, 1);
  writeJsonFile(RECEPTIONISTS_FILE, receptionists);

  res.json({ success: true, message: 'Réceptionniste supprimé' });
};
