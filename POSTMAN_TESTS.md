# Tests Postman - API Hôpital

## 🚀 Prérequis

1. Démarrer le serveur backend:
```bash
cd hopital-back
node server.js
```

2. Le serveur doit tourner sur: `http://localhost:3002`

---

## 📋 Collection Postman

### 1️⃣ AUTHENTIFICATION

#### 1.1 Login Admin
```
POST http://localhost:3002/api/auth/login
```
**Headers:**
```
Content-Type: application/json
```
**Body (raw JSON):**
```json
{
  "username": "admin",
  "password": "123"
}
```
**Réponse attendue:**
```json
{
  "success": true,
  "message": "Connexion réussie",
  "user": {
    "id": "admin-001",
    "username": "admin",
    "name": "Administrateur Principal",
    "role": "admin"
  }
}
```
**⚠️ IMPORTANT:** Copier l'`id` de la réponse (ex: `admin-001`) pour les requêtes suivantes!

---

#### 1.2 Login Docteur
```
POST http://localhost:3002/api/auth/login
```
**Body:**
```json
{
  "username": "doctor",
  "password": "123"
}
```

---

#### 1.3 Login Réceptionniste
```
POST http://localhost:3002/api/auth/login
```
**Body:**
```json
{
  "username": "reception",
  "password": "123"
}
```

---

### 2️⃣ UTILISATEURS (Admin uniquement)

#### 2.1 Liste des utilisateurs
```
GET http://localhost:3002/api/auth/users
```
**Headers:**
```
Authorization: Bearer admin-001
```

---

#### 2.2 Créer un utilisateur
```
POST http://localhost:3002/api/auth/users
```
**Headers:**
```
Authorization: Bearer admin-001
Content-Type: application/json
```
**Body:**
```json
{
  "username": "newuser",
  "password": "password123",
  "name": "Nouveau Utilisateur",
  "role": "receptionist"
}
```

---

#### 2.3 Supprimer un utilisateur
```
DELETE http://localhost:3002/api/auth/users/user-1234567890
```
**Headers:**
```
Authorization: Bearer admin-001
```
**Note:** Remplacer `user-1234567890` par l'ID réel de l'utilisateur

---

### 3️⃣ DOCTEURS (Admin uniquement)

#### 3.1 Liste des docteurs
```
GET http://localhost:3002/api/doctors
```
**Headers:**
```
Authorization: Bearer admin-001
```

---

#### 3.2 Créer un docteur
```
POST http://localhost:3002/api/doctors
```
**Headers:**
```
Authorization: Bearer admin-001
Content-Type: application/json
```
**Body:**
```json
{
  "name": "Dr. Martin Dupont",
  "speciality": "Cardiologie",
  "phone": "0612345678",
  "email": "martin.dupont@hopital.fr",
  "status": "dispo"
}
```

---

#### 3.3 Modifier un docteur
```
PUT http://localhost:3002/api/doctors/doc-1234567890
```
**Headers:**
```
Authorization: Bearer admin-001
Content-Type: application/json
```
**Body:**
```json
{
  "name": "Dr. Martin Dupont",
  "speciality": "Cardiologie",
  "phone": "0612345678",
  "email": "martin.dupont@hopital.fr",
  "status": "occupé"
}
```

---

#### 3.4 Supprimer un docteur
```
DELETE http://localhost:3002/api/doctors/doc-1234567890
```
**Headers:**
```
Authorization: Bearer admin-001
```

---

### 4️⃣ PATIENTS (Admin, Réceptionniste, Docteur)

#### 4.1 Liste des patients
```
GET http://localhost:3002/api/patients
```
**Headers:**
```
Authorization: Bearer admin-001
```
**Note:** Fonctionne aussi avec `doc-001` ou `rec-001`

---

#### 4.2 Créer un patient (Admin/Réceptionniste)
```
POST http://localhost:3002/api/patients
```
**Headers:**
```
Authorization: Bearer admin-001
Content-Type: application/json
```
**Body:**
```json
{
  "firstName": "Jean",
  "lastName": "Dupont",
  "age": 45,
  "gender": "Homme",
  "phone": "0612345678",
  "bloodGroup": "A+",
  "status": "Consultation",
  "appointmentStatus": "en attente",
  "doctorId": "doc-001",
  "roomId": null
}
```

---

#### 4.3 Modifier un patient
```
PUT http://localhost:3002/api/patients/pat-1234567890
```
**Headers:**
```
Authorization: Bearer admin-001
Content-Type: application/json
```
**Body:**
```json
{
  "status": "Hospitalisé",
  "roomId": "room-101"
}
```

---

#### 4.4 Supprimer un patient (Admin/Réceptionniste)
```
DELETE http://localhost:3002/api/patients/pat-1234567890
```
**Headers:**
```
Authorization: Bearer admin-001
```

---

### 5️⃣ RÉCEPTIONNISTES (Admin uniquement)

#### 5.1 Liste des réceptionnistes
```
GET http://localhost:3002/api/receptionists
```
**Headers:**
```
Authorization: Bearer admin-001
```

---

#### 5.2 Créer un réceptionniste
```
POST http://localhost:3002/api/receptionists
```
**Headers:**
```
Authorization: Bearer admin-001
Content-Type: application/json
```
**Body:**
```json
{
  "name": "Marie Accueil",
  "phone": "0612345678",
  "email": "marie.accueil@hopital.fr",
  "shift": "Matin"
}
```

---

#### 5.3 Modifier un réceptionniste
```
PUT http://localhost:3002/api/receptionists/rec-1234567890
```
**Headers:**
```
Authorization: Bearer admin-001
Content-Type: application/json
```
**Body:**
```json
{
  "shift": "Après-midi"
}
```

---

#### 5.4 Supprimer un réceptionniste
```
DELETE http://localhost:3002/api/receptionists/rec-1234567890
```
**Headers:**
```
Authorization: Bearer admin-001
```

---

### 6️⃣ CHAMBRES (Admin, Réceptionniste)

#### 6.1 Liste des chambres
```
GET http://localhost:3002/api/rooms
```
**Headers:**
```
Authorization: Bearer admin-001
```
**Note:** Fonctionne aussi avec `rec-001`

---

#### 6.2 Créer une chambre
```
POST http://localhost:3002/api/rooms
```
**Headers:**
```
Authorization: Bearer admin-001
Content-Type: application/json
```
**Body:**
```json
{
  "number": "101",
  "type": "Standard",
  "status": "Disponible",
  "floor": 1,
  "capacity": 2
}
```

---

#### 6.3 Modifier une chambre
```
PUT http://localhost:3002/api/rooms/room-1234567890
```
**Headers:**
```
Authorization: Bearer admin-001
Content-Type: application/json
```
**Body:**
```json
{
  "status": "Occupée"
}
```

---

#### 6.4 Supprimer une chambre
```
DELETE http://localhost:3002/api/rooms/room-1234567890
```
**Headers:**
```
Authorization: Bearer admin-001
```

---

### 7️⃣ RENDEZ-VOUS (Tous les rôles)

#### 7.1 Liste des rendez-vous
```
GET http://localhost:3002/api/appointments
```
**Headers:**
```
Authorization: Bearer admin-001
```
**Note:** Fonctionne avec tous les rôles

---

#### 7.2 Créer un rendez-vous
```
POST http://localhost:3002/api/appointments
```
**Headers:**
```
Authorization: Bearer admin-001
Content-Type: application/json
```
**Body:**
```json
{
  "patientId": "pat-1234567890",
  "doctorId": "doc-001",
  "date": "2024-03-15",
  "time": "14:30",
  "reason": "Consultation de suivi",
  "status": "Confirmé"
}
```

---

#### 7.3 Modifier un rendez-vous
```
PUT http://localhost:3002/api/appointments/apt-1234567890
```
**Headers:**
```
Authorization: Bearer admin-001
Content-Type: application/json
```
**Body:**
```json
{
  "status": "Annulé"
}
```

---

#### 7.4 Supprimer un rendez-vous (Admin/Réceptionniste)
```
DELETE http://localhost:3002/api/appointments/apt-1234567890
```
**Headers:**
```
Authorization: Bearer admin-001
```

---

### 8️⃣ LOGS

#### 8.1 Liste des logs (Admin uniquement)
```
GET http://localhost:3002/api/logs
```
**Headers:**
```
Authorization: Bearer admin-001
```

---

#### 8.2 Créer un log (Tous)
```
POST http://localhost:3002/api/logs
```
**Headers:**
```
Authorization: Bearer admin-001
Content-Type: application/json
```
**Body:**
```json
{
  "action": "CREATE_PATIENT",
  "details": "Création du patient Jean Dupont",
  "userId": "admin-001",
  "userName": "Administrateur Principal"
}
```

---

#### 8.3 Supprimer tous les logs (Admin uniquement)
```
DELETE http://localhost:3002/api/logs
```
**Headers:**
```
Authorization: Bearer admin-001
```

---

## 🧪 Tests d'Erreurs

### Test 1: Requête sans token
```
GET http://localhost:3002/api/doctors
```
**Sans header Authorization**

**Réponse attendue:**
```json
{
  "success": false,
  "message": "Token d'authentification manquant"
}
```

---

### Test 2: Token invalide
```
GET http://localhost:3002/api/doctors
```
**Headers:**
```
Authorization: Bearer invalid-token-123
```

**Réponse attendue:**
```json
{
  "success": false,
  "message": "Token invalide ou utilisateur non trouvé"
}
```

---

### Test 3: Accès non autorisé (Docteur essaie d'accéder aux docteurs)
```
GET http://localhost:3002/api/doctors
```
**Headers:**
```
Authorization: Bearer doc-001
```

**Réponse attendue:**
```json
{
  "success": false,
  "message": "Accès refusé. Droits administrateur requis."
}
```

---

### Test 4: Login avec mauvais identifiants
```
POST http://localhost:3002/api/auth/login
```
**Body:**
```json
{
  "username": "admin",
  "password": "wrongpassword"
}
```

**Réponse attendue:**
```json
{
  "success": false,
  "message": "Identifiants incorrects"
}
```

---

## 📊 Tableau Récapitulatif des Permissions

| Endpoint | Admin | Docteur | Réceptionniste |
|----------|-------|---------|----------------|
| POST /auth/login | ✅ | ✅ | ✅ |
| GET /auth/users | ✅ | ❌ | ❌ |
| POST /auth/users | ✅ | ❌ | ❌ |
| DELETE /auth/users/:id | ✅ | ❌ | ❌ |
| GET /doctors | ✅ | ❌ | ❌ |
| POST /doctors | ✅ | ❌ | ❌ |
| PUT /doctors/:id | ✅ | ❌ | ❌ |
| DELETE /doctors/:id | ✅ | ❌ | ❌ |
| GET /patients | ✅ | ✅ | ✅ |
| POST /patients | ✅ | ❌ | ✅ |
| PUT /patients/:id | ✅ | ✅ | ✅ |
| DELETE /patients/:id | ✅ | ❌ | ✅ |
| GET /receptionists | ✅ | ❌ | ❌ |
| POST /receptionists | ✅ | ❌ | ❌ |
| PUT /receptionists/:id | ✅ | ❌ | ❌ |
| DELETE /receptionists/:id | ✅ | ❌ | ❌ |
| GET /rooms | ✅ | ❌ | ✅ |
| POST /rooms | ✅ | ❌ | ✅ |
| PUT /rooms/:id | ✅ | ❌ | ✅ |
| DELETE /rooms/:id | ✅ | ❌ | ✅ |
| GET /appointments | ✅ | ✅ | ✅ |
| POST /appointments | ✅ | ✅ | ✅ |
| PUT /appointments/:id | ✅ | ✅ | ✅ |
| DELETE /appointments/:id | ✅ | ❌ | ✅ |
| GET /logs | ✅ | ❌ | ❌ |
| POST /logs | ✅ | ✅ | ✅ |
| DELETE /logs | ✅ | ❌ | ❌ |

---

## 💡 Conseils Postman

### 1. Créer une variable d'environnement
- Créer un environnement "Hopital Dev"
- Ajouter la variable `baseUrl` = `http://localhost:3002/api`
- Ajouter la variable `token` = `admin-001`
- Utiliser `{{baseUrl}}/doctors` au lieu de l'URL complète
- Utiliser `Bearer {{token}}` dans Authorization

### 2. Créer une collection
- Organiser les requêtes par catégorie (Auth, Doctors, Patients, etc.)
- Sauvegarder les exemples de réponses
- Ajouter des tests automatiques

### 3. Script de pré-requête (pour auto-login)
Dans l'onglet "Pre-request Script" de la collection:
```javascript
// Auto-login si pas de token
if (!pm.environment.get("token")) {
    pm.sendRequest({
        url: 'http://localhost:3002/api/auth/login',
        method: 'POST',
        header: {
            'Content-Type': 'application/json',
        },
        body: {
            mode: 'raw',
            raw: JSON.stringify({
                username: 'admin',
                password: '123'
            })
        }
    }, function (err, res) {
        if (!err) {
            const jsonData = res.json();
            pm.environment.set("token", jsonData.user.id);
        }
    });
}
```

---

## 🎯 Ordre de Test Recommandé

1. ✅ Login Admin
2. ✅ Créer un docteur
3. ✅ Créer un réceptionniste
4. ✅ Créer une chambre
5. ✅ Créer un patient
6. ✅ Créer un rendez-vous
7. ✅ Créer un log
8. ✅ Lister toutes les ressources
9. ✅ Modifier une ressource
10. ✅ Supprimer une ressource
11. ✅ Tester les erreurs d'autorisation
