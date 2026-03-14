import { readJsonFile, writeJsonFile } from '../utils/fileHelper.js';

const APPOINTMENTS_FILE = 'appointments.json';

export const getAllAppointments = (req, res) => {
  const appointments = readJsonFile(APPOINTMENTS_FILE);
  res.json({ success: true, appointments });
};

export const createAppointment = (req, res) => {
  const appointments = readJsonFile(APPOINTMENTS_FILE);
  
  const newAppointment = {
    id: `apt-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  appointments.push(newAppointment);
  writeJsonFile(APPOINTMENTS_FILE, appointments);

  res.status(201).json({ success: true, appointment: newAppointment });
};

export const updateAppointment = (req, res) => {
  const { id } = req.params;
  const appointments = readJsonFile(APPOINTMENTS_FILE);
  
  const index = appointments.findIndex(a => a.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Rendez-vous non trouvé' });
  }

  appointments[index] = { ...appointments[index], ...req.body, updatedAt: new Date().toISOString() };
  writeJsonFile(APPOINTMENTS_FILE, appointments);

  res.json({ success: true, appointment: appointments[index] });
};

export const deleteAppointment = (req, res) => {
  const { id } = req.params;
  let appointments = readJsonFile(APPOINTMENTS_FILE);
  
  const index = appointments.findIndex(a => a.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Rendez-vous non trouvé' });
  }

  appointments.splice(index, 1);
  writeJsonFile(APPOINTMENTS_FILE, appointments);

  res.json({ success: true, message: 'Rendez-vous supprimé' });
};
