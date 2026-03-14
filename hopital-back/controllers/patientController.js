import { readJsonFile, writeJsonFile } from '../utils/fileHelper.js';

const PATIENTS_FILE = 'patients.json';

export const getAllPatients = (req, res) => {
  const patients = readJsonFile(PATIENTS_FILE);
  res.json({ success: true, patients });
};

export const createPatient = (req, res) => {
  const patients = readJsonFile(PATIENTS_FILE);
  
  const newPatient = {
    id: `pat-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };

  patients.push(newPatient);
  writeJsonFile(PATIENTS_FILE, patients);

  res.status(201).json({ success: true, patient: newPatient });
};

export const updatePatient = (req, res) => {
  const { id } = req.params;
  const patients = readJsonFile(PATIENTS_FILE);
  
  const index = patients.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Patient non trouvé' });
  }

  patients[index] = { ...patients[index], ...req.body, updatedAt: new Date().toISOString() };
  writeJsonFile(PATIENTS_FILE, patients);

  res.json({ success: true, patient: patients[index] });
};

export const deletePatient = (req, res) => {
  const { id } = req.params;
  let patients = readJsonFile(PATIENTS_FILE);
  
  const index = patients.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Patient non trouvé' });
  }

  patients.splice(index, 1);
  writeJsonFile(PATIENTS_FILE, patients);

  res.json({ success: true, message: 'Patient supprimé' });
};
