import { readJsonFile, writeJsonFile } from '../utils/fileHelper.js';

const LOGS_FILE = 'logs.json';

export const getAllLogs = (req, res) => {
  const logs = readJsonFile(LOGS_FILE);
  res.json({ success: true, logs });
};

export const createLog = (req, res) => {
  const logs = readJsonFile(LOGS_FILE);
  
  const newLog = {
    id: `log-${Date.now()}`,
    ...req.body,
    timestamp: new Date().toISOString()
  };

  logs.push(newLog);
  writeJsonFile(LOGS_FILE, logs);

  res.status(201).json({ success: true, log: newLog });
};

export const deleteLogs = (req, res) => {
  writeJsonFile(LOGS_FILE, []);
  res.json({ success: true, message: 'Tous les logs ont été supprimés' });
};
