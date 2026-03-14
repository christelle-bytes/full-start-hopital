# 🏥 Système de Gestion Hospitalière

Application complète de gestion hospitalière avec frontend Vue.js et backend Node.js/Express.

## 📋 Table des Matières

- [Fonctionnalités](#fonctionnalités)
- [Technologies](#technologies)
- [Installation](#installation)
- [Configuration](#configuration)
- [Utilisation](#utilisation)
- [API Documentation](#api-documentation)
- [Tests](#tests)
- [Structure du Projet](#structure-du-projet)
- [Sécurité](#sécurité)
- [Contribution](#contribution)

## ✨ Fonctionnalités

### Gestion Multi-Rôles
- **Administrateur**: Gestion complète du système
- **Docteur**: Gestion des patients et rendez-vous
- **Réceptionniste**: Accueil, patients, chambres, rendez-vous

### Modules Principaux
- 👥 Gestion des utilisateurs
- 👨‍⚕️ Gestion des docteurs
- 🏥 Gestion des patients
- 🛏️ Gestion des chambres
- 📅 Gestion des rendez-vous
- 📊 Logs d'activité
- 🔐 Authentification et autorisation

## 🛠️ Technologies

### Frontend
- **Vue.js 3** - Framework JavaScript progressif
- **Vue Router** - Routage
- **Vite** - Build tool
- **TailwindCSS** - Framework CSS (si utilisé)

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **File System** - Stockage JSON
- **CORS** - Cross-Origin Resource Sharing

## 📦 Installation

### Prérequis
- Node.js (v14 ou supérieur)
- npm ou yarn

### Cloner le projet
```bash
git clone <votre-repo-url>
cd hopital
```

### Installation Backend
```bash
cd hopital-back
npm install
```

### Installation Frontend
```bash
cd font-hopital
npm install
```

## ⚙️ Configuration

### Backend
Le serveur backend tourne sur le port **3002** par défaut.

Pour modifier le port, éditez `hopital-back/server.js`:
```javascript
const port = 3002 // Changer ici
```

### Frontend
L'URL de l'API est configurée dans `font-hopital/src/config/api.js`:
```javascript
export const API_BASE_URL = 'http://localhost:3002/api';
```

## 🚀 Utilisation

### Démarrer le Backend
```bash
cd hopital-back
npm run dev
# ou
node server.js
```
Le serveur démarre sur `http://localhost:3002`

### Démarrer le Frontend
```bash
cd font-hopital
npm run dev
```
L'application démarre sur `http://localhost:5173` (ou le port indiqué par Vite)

### Comptes par Défaut

| Rôle | Username | Password |
|------|----------|----------|
| Admin | `admin` | `123` |
| Docteur | `doctor` | `123` |
| Réceptionniste | `reception` | `123` |

## 📚 API Documentation

Consultez les fichiers suivants pour la documentation complète:
- **[SETUP.md](./SETUP.md)** - Guide de configuration et endpoints
- **[POSTMAN_TESTS.md](./POSTMAN_TESTS.md)** - Collection Postman complète
- **[MODIFICATIONS.md](./MODIFICATIONS.md)** - Liste des modifications

### Endpoints Principaux

#### Authentification
```
POST /api/auth/login
GET  /api/auth/users (admin)
POST /api/auth/users (admin)
DELETE /api/auth/users/:id (admin)
```

#### Ressources
```
/api/doctors        - Gestion des docteurs (admin)
/api/patients       - Gestion des patients (admin, réceptionniste, docteur)
/api/receptionists  - Gestion des réceptionnistes (admin)
/api/rooms          - Gestion des chambres (admin, réceptionniste)
/api/appointments   - Gestion des rendez-vous (tous)
/api/logs           - Logs d'activité (admin)
```

## 🧪 Tests

### Tester l'API avec Node.js
```bash
node test-api.js
```

### Tester avec Postman
Importez la collection depuis `POSTMAN_TESTS.md` ou testez manuellement les endpoints.

### Exemple de test rapide
```bash
# Test de connexion
curl -X POST http://localhost:3002/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"123"}'
```

## 📁 Structure du Projet

```
hopital/
├── font-hopital/              # Frontend Vue.js
│   ├── src/
│   │   ├── assets/           # Ressources statiques
│   │   ├── components/       # Composants Vue
│   │   ├── config/           # Configuration (API URL)
│   │   ├── layouts/          # Layouts par rôle
│   │   ├── router/           # Configuration du routeur
│   │   ├── services/         # Services API
│   │   ├── store/            # Store (auth)
│   │   ├── utils/            # Utilitaires
│   │   ├── views/            # Pages/Vues
│   │   ├── App.vue
│   │   └── main.js
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── hopital-back/              # Backend Node.js/Express
│   ├── controllers/          # Logique métier
│   ├── data/                 # Fichiers JSON (base de données)
│   ├── middlewares/          # Middlewares (auth)
│   ├── routes/               # Routes API
│   ├── utils/                # Utilitaires
│   ├── app.js                # Configuration Express
│   ├── server.js             # Point d'entrée
│   └── package.json
│
├── .gitignore
├── README.md                  # Ce fichier
├── SETUP.md                   # Guide de configuration
├── POSTMAN_TESTS.md          # Tests Postman
├── MODIFICATIONS.md          # Liste des modifications
└── test-api.js               # Script de test
```

## 🔐 Sécurité

### Authentification
- Token-based authentication (Bearer token)
- Token = ID utilisateur stocké dans localStorage
- Envoyé automatiquement dans le header `Authorization`

### Autorisation
- Middlewares de vérification des rôles
- Protection des routes sensibles
- Contrôle d'accès basé sur les rôles (RBAC)

### Middlewares
- `isAuthenticated` - Vérifie l'authentification
- `isAdmin` - Vérifie le rôle admin
- `hasRole(...roles)` - Vérifie les rôles multiples

### ⚠️ Important pour la Production
- [ ] Changer les mots de passe par défaut
- [ ] Utiliser des tokens JWT au lieu des IDs
- [ ] Ajouter HTTPS
- [ ] Utiliser une vraie base de données (MongoDB, PostgreSQL)
- [ ] Ajouter la validation des données
- [ ] Implémenter le rate limiting
- [ ] Ajouter des logs de sécurité
- [ ] Hasher les mots de passe (bcrypt)

## 🤝 Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 Licence

Ce projet est sous licence MIT - voir le fichier LICENSE pour plus de détails.

## 👥 Auteurs

- Votre Nom - Développement initial

## 🙏 Remerciements

- Vue.js team
- Express.js team
- Tous les contributeurs

## 📞 Support

Pour toute question ou problème:
- Ouvrir une issue sur GitHub
- Contacter: votre-email@example.com

---

**Note**: Ce projet est à des fins éducatives. Pour une utilisation en production, veuillez implémenter les mesures de sécurité appropriées.
