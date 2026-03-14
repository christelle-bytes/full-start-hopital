// ============================================
// CONTRÔLEUR D'AUTHENTIFICATION
// ============================================
// Utilité: Gérer la connexion et les utilisateurs
// Routes: /api/auth/*

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Chemin vers le fichier users.json
const usersFilePath = path.join(__dirname, '../data/users.json');

// ============================================
// FONCTION HELPER: LIRE LES UTILISATEURS
// ============================================
const readUsers = () => {
  try {
    const data = fs.readFileSync(usersFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Erreur lecture fichier users:', error);
    return [];
  }
};

// ============================================
// FONCTION HELPER: ÉCRIRE LES UTILISATEURS
// ============================================
const writeUsers = (users) => {
  try {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf8');
  } catch (error) {
    console.error('Erreur écriture fichier users:', error);
    throw error;
  }
};

// ============================================
// ROUTE 1: LOGIN (CONNEXION)
// ============================================
// POST /api/auth/login
// Body: { username: "admin", password: "123" }
// Retourne: { success: true, user: {...} }
export const login = (req, res) => {
  const { username, password } = req.body;

  // Vérifier que username et password sont fournis
  if (!username || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Username et password requis' 
    });
  }

  // Lire tous les utilisateurs
  const users = readUsers();
  // console.log(users);
  
  
  // Chercher l'utilisateur avec ce username et password
  const user = users.find(u => u.username === username && u.password === password);

  // Si pas trouvé, identifiants incorrects
  if (!user) {
    return res.status(401).json({ 
      success: false, 
      message: 'Identifiants incorrects' 
    });
  }

  // Enlever le mot de passe avant de renvoyer l'utilisateur
  // { password: _, ...userWithoutPassword } → déstructuration pour exclure password
  const { password: _, ...userWithoutPassword } = user;
  
  // Renvoyer l'utilisateur (sans le password)
  res.json({ 
    success: true, 
    message: 'Connexion réussie',
    user: userWithoutPassword 
  });
};

// ============================================
// ROUTE 2: RÉCUPÉRER TOUS LES UTILISATEURS
// ============================================
// GET /api/auth/users
// Retourne: { success: true, users: [...] }
export const getAllUsers = (req, res) => {
  // Lire tous les utilisateurs
  const users = readUsers();
  
  // Enlever les mots de passe de tous les utilisateurs
  const usersWithoutPasswords = users.map(({ password, ...user }) => user);
  
  // Renvoyer la liste
  res.json({ 
    success: true, 
    users: usersWithoutPasswords 
  });
};

// ============================================
// ROUTE 3: CRÉER UN UTILISATEUR
// ============================================
// POST /api/auth/users
// Body: { username, password, name, role }
// Retourne: { success: true, user: {...} }
export const createUser = (req, res) => {
  const { username, password, name, role } = req.body;

  // Vérifier que tous les champs sont fournis
  if (!username || !password || !name || !role) {
    return res.status(400).json({ 
      success: false, 
      message: 'Tous les champs sont requis' 
    });
  }

  // Lire les utilisateurs existants
  const users = readUsers();
  
  // Vérifier si le username existe déjà
  const exists = users.find(u => u.username === username);

  if (exists) {
    return res.status(409).json({ 
      success: false, 
      message: 'Cet identifiant est déjà utilisé' 
    });
  }

  // Créer le nouvel utilisateur
  const newUser = {
    id: `user-${Date.now()}`, // ID unique basé sur le timestamp
    username,
    password,
    name,
    role,
    createdAt: new Date().toISOString() // Date de création
  };

  // Ajouter à la liste
  users.push(newUser);
  
  // Sauvegarder dans le fichier
  writeUsers(users);

  // Enlever le password avant de renvoyer
  const { password: _, ...userWithoutPassword } = newUser;

  // Renvoyer le nouvel utilisateur
  res.status(201).json({ 
    success: true, 
    message: 'Utilisateur créé avec succès',
    user: userWithoutPassword 
  });
};

// ============================================
// ROUTE 4: SUPPRIMER UN UTILISATEUR
// ============================================
// DELETE /api/auth/users/:userId
// Retourne: { success: true, message: "..." }
export const deleteUser = (req, res) => {
  const { userId } = req.params; // Récupérer l'ID depuis l'URL

  // Protection: Empêcher la suppression de l'admin principal
  if (userId === 'admin-001') {
    return res.status(403).json({ 
      success: false, 
      message: 'Impossible de supprimer l\'administrateur principal' 
    });
  }

  // Lire les utilisateurs
  const users = readUsers();
  
  // Trouver l'index de l'utilisateur à supprimer
  const userIndex = users.findIndex(u => u.id === userId);

  // Si pas trouvé
  if (userIndex === -1) {
    return res.status(404).json({ 
      success: false, 
      message: 'Utilisateur non trouvé' 
    });
  }

  // Supprimer l'utilisateur du tableau
  users.splice(userIndex, 1);
  
  // Sauvegarder
  writeUsers(users);

  // Confirmer la suppression
  res.json({ 
    success: true, 
    message: 'Utilisateur supprimé avec succès' 
  });
};
