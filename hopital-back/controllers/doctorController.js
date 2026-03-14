import { readJsonFile, writeJsonFile } from '../utils/fileHelper.js';

const DOCTORS_FILE = 'doctors.json';

export const getAllDoctors = (req, res) => {
  const doctors = readJsonFile(DOCTORS_FILE);
  res.json({ success: true, doctors });
};

export const createDoctor = (req, res) => {
  const doctors = readJsonFile(DOCTORS_FILE);
  
  const newDoctor = {
    id: `doc-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };

  doctors.push(newDoctor);
  writeJsonFile(DOCTORS_FILE, doctors);

  res.status(201).json({ success: true, doctor: newDoctor });
};

export const updateDoctor = (req, res) => {
  const { id } = req.params;
  const doctors = readJsonFile(DOCTORS_FILE);
  
  const index = doctors.findIndex(d => d.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Docteur non trouvé' });
  }

  doctors[index] = { ...doctors[index], ...req.body, updatedAt: new Date().toISOString() };
  writeJsonFile(DOCTORS_FILE, doctors);

  res.json({ success: true, doctor: doctors[index] });
};

export const deleteDoctor = (req, res) => {
  const { id } = req.params;
  let doctors = readJsonFile(DOCTORS_FILE);
  
  const index = doctors.findIndex(d => d.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Docteur non trouvé' });
  }

  doctors.splice(index, 1);
  writeJsonFile(DOCTORS_FILE, doctors);

  res.json({ success: true, message: 'Docteur supprimé' });
};
