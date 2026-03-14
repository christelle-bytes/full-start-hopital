# Configuration Backend Complet avec Authentification

## ✅ Ce qui a été fait

Toutes les actions admin ont été migrées vers le backend avec authentification et autorisation:

- ❌ **Avant**: Toutes les données étaient stockées dans le localStorage du navigateur
- ✅ **Maintenant**: Toutes les données sont stockées dans des fichiers JSON côté backend et gérées via API REST sécurisée

## Sécurité

### Middlewares d'authentification
- `isAuthenticated` - Vérifie que l'utilisateur est connecté
- `isAdmin` - Vérifie que l'utilisateur a le rôle admin
- `hasRole(...roles)` - Vérifie que l'utilisateur a un des rôles spécifiés

### Protection des routes
- **Docteurs**: Admin uniquement
- **Patients**: Admin, Réceptionniste, Docteur (lecture), Admin/Réceptionniste (écriture)
- **Réceptionnistes**: Admin uniquement
- **Chambres**: Admin et Réceptionniste
- **Rendez-vous**: Tous les rôles (avec restrictions)
- **Logs**: Admin (lecture/suppression), Tous (création)
- **Utilisateurs**: Admin uniquement

### Token d'authentification
Le frontend envoie automatiquement le token (ID utilisateur) dans le header `Authorization: Bearer {userId}` pour toutes les requêtes authentifiées.

## Backend

1. Démarrer le serveur backend:
```bash
cd hopital-back
npm run dev
```

Le serveur démarre sur `http://localhost:3002`

## Frontend

1. Démarrer le frontend:
```bash
cd font-hopital
npm run dev
```

## Utilisateurs par défaut

Les utilisateurs sont stockés dans `hopital-back/data/users.json`:

- **Admin**: username: `admin`, password: `123`
- **Docteur**: username: `doctor`, password: `123`
- **Réceptionniste**: username: `reception`, password: `123`

## API Endpoints

### Authentification
- `POST /api/auth/login` - Connexion (public)
- `GET /api/auth/users` - Liste des utilisateurs (admin)
- `POST /api/auth/users` - Créer un utilisateur (admin)
- `DELETE /api/auth/users/:userId` - Supprimer un utilisateur (admin)

### Docteurs (admin uniquement)
- `GET /api/doctors` - Liste des docteurs
- `POST /api/doctors` - Créer un docteur
- `PUT /api/doctors/:id` - Modifier un docteur
- `DELETE /api/doctors/:id` - Supprimer un docteur

### Patients (admin, réceptionniste, docteur)
- `GET /api/patients` - Liste des patients
- `POST /api/patients` - Créer un patient (admin, réceptionniste)
- `PUT /api/patients/:id` - Modifier un patient
- `DELETE /api/patients/:id` - Supprimer un patient (admin, réceptionniste)

### Réceptionnistes (admin uniquement)
- `GET /api/receptionists` - Liste des réceptionnistes
- `POST /api/receptionists` - Créer un réceptionniste
- `PUT /api/receptionists/:id` - Modifier un réceptionniste
- `DELETE /api/receptionists/:id` - Supprimer un réceptionniste

### Chambres (admin, réceptionniste)
- `GET /api/rooms` - Liste des chambres
- `POST /api/rooms` - Créer une chambre
- `PUT /api/rooms/:id` - Modifier une chambre
- `DELETE /api/rooms/:id` - Supprimer une chambre

### Rendez-vous (tous les rôles authentifiés)
- `GET /api/appointments` - Liste des rendez-vous
- `POST /api/appointments` - Créer un rendez-vous (admin, réceptionniste, docteur)
- `PUT /api/appointments/:id` - Modifier un rendez-vous (admin, réceptionniste, docteur)
- `DELETE /api/appointments/:id` - Supprimer un rendez-vous (admin, réceptionniste)

### Logs
- `GET /api/logs` - Liste des logs (admin)
- `POST /api/logs` - Créer un log (tous)
- `DELETE /api/logs` - Supprimer tous les logs (admin)

## Fichiers de données

Tous les fichiers sont dans `hopital-back/data/`:
- `users.json` - Utilisateurs
- `doctors.json` - Docteurs
- `patients.json` - Patients
- `receptionists.json` - Réceptionnistes
- `rooms.json` - Chambres
- `appointments.json` - Rendez-vous
- `logs.json` - Logs d'activité

## Test de l'API

Vous pouvez tester avec Node.js:
```bash
node test-api.js
```

## Important

⚠️ **Sans le backend, l'application ne fonctionnera pas!** Toutes les données sont maintenant gérées côté serveur avec authentification. Assurez-vous que le serveur backend est démarré avant d'utiliser l'application.
