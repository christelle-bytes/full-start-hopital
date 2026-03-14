// ============================================
// FILE HELPER - UTILITAIRE POUR FICHIERS JSON
// ============================================
// Utilité: Fonctions réutilisables pour lire/écrire dans les fichiers JSON
// Utilisé par: Tous les contrôleurs (authController, doctorController, etc.)

import fs from 'fs'; // Module Node.js pour manipuler les fichiers
import path from 'path'; // Module pour gérer les chemins de fichiers
import { fileURLToPath } from 'url'; // Pour obtenir le chemin du fichier actuel

// Obtenir le chemin du fichier actuel (nécessaire avec ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); // Dossier du fichier actuel

// ============================================
// FONCTION 1: LIRE UN FICHIER JSON
// ============================================
// Exemple: readJsonFile('users.json') → retourne le tableau des users
export const readJsonFile = (filename) => {
  try {
    // Construire le chemin complet: hopital-back/data/users.json
    const filePath = path.join(__dirname, '../data', filename);
    
    // Lire le contenu du fichier en texte
    const data = fs.readFileSync(filePath, 'utf8');
    
    // Convertir le texte JSON en objet JavaScript
    return JSON.parse(data);
  } catch (error) {
    console.error(`Erreur lecture ${filename}:`, error);
    return []; // Retourne un tableau vide en cas d'erreur
  }
};

// ============================================
// FONCTION 2: ÉCRIRE DANS UN FICHIER JSON
// ============================================
// Exemple: writeJsonFile('users.json', users) → sauvegarde les users
export const writeJsonFile = (filename, data) => {
  try {
    // Construire le chemin complet
    const filePath = path.join(__dirname, '../data', filename);
    
    // Convertir l'objet JavaScript en texte JSON formaté (avec indentation)
    // null, 2 → indentation de 2 espaces pour rendre le fichier lisible
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    
    return true; // Succès
  } catch (error) {
    console.error(`Erreur écriture ${filename}:`, error);
    throw error; // Relancer l'erreur pour que le contrôleur puisse la gérer
  }
};
