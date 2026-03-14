# Guide Migration Backend - Ce qui a été fait

## 🔐 FONCTIONNALITÉ : LOGIN

### Backend
- **Fichier** : `hopital-back/controllers/authController.js`
  - Fonction `login()` : Vérifie username + password, renvoie l'utilisateur

- **Fichier** : `hopital-back/routes/authRoutes.js`
  - Route `POST /api/auth/login` → appelle `login()`

- **Fichier** : `hopital-back/data/users.json`
  - Liste des utilisateurs (admin, doctor, receptionist)

### Frontend
- **Fichier** : `font-hopital/src/store/auth.js`
  - Fonction `login()` : Appelle l'API `/auth/login` au lieu de localStorage

- **Fichier** : `font-hopital/src/views/LoginView.vue`
  - Fonction `handleLogin()` : Ajout async/await, isLoading, gestion erreurs

---

## 👥 FONCTIONNALITÉ : GESTION UTILISATEURS

### Backend
- **Fichier** : `hopital-back/controllers/authController.js`
  - Fonction `getAllUsers()` : Récupère tous les utilisateurs
  - Fonction `createUser()` : Crée un utilisateur
  - Fonction `deleteUser()` : Supprime un utilisateur

- **Fichier** : `hopital-back/routes/authRoutes.js`
  - Route `GET /api/auth/users` → `getAllUsers()`
  - Route `POST /api/auth/users` → `createUser()`
  - Route `DELETE /api/auth/users/:userId` → `deleteUser()`
  - Protection : `isAuthenticated` + `isAdmin`

### Frontend
- **Fichier** : `font-hopital/src/services/userServices.js`
  - Fonction `getAllUsers()` : Appelle `GET /api/auth/users`
  - Fonction `createUser()` : Appelle `POST /api/auth/users`
  - Fonction `deleteUser()` : Appelle `DELETE /api/auth/users/:userId`

- **Fichier** : `font-hopital/src/views/admin/Users.vue`
  - Remplacé localStorage par `userService.getAllUsers()`, `createUser()`, `deleteUser()`

---

## 🏥 FONCTIONNALITÉ : GESTION PATIENTS

### Backend
- **Fichier** : `hopital-back/controllers/patientController.js`
  - Fonction `getAllPatients()` : Récupère tous les patients
  - Fonction `createPatient()` : Crée un patient
  - Fonction `updatePatient()` : Modifie un patient
  - Fonction `deletePatient()` : Supprime un patient

- **Fichier** : `hopital-back/routes/patientRoutes.js`
  - Route `GET /api/patients` → `getAllPatients()`
  - Route `POST /api/patients` → `createPatient()`
  - Route `PUT /api/patients/:id` → `updatePatient()`
  - Route `DELETE /api/patients/:id` → `deletePatient()`
  - Protection : admin + receptionist + doctor (lecture)

- **Fichier** : `hopital-back/data/patients.json`
  - Liste des patients

### Frontend
- **Fichier** : `font-hopital/src/services/PatientServices.js`
  - Fonction `getPatients()` : Appelle `GET /api/patients`
  - Fonction `addPatient()` : Appelle `POST /api/patients`
  - Fonction `updatePatient()` : Appelle `PUT /api/patients/:id`
  - Fonction `deletePatient()` : Appelle `DELETE /api/patients/:id`

- **Fichier** : `font-hopital/src/views/admin/PatientsAdmin.vue`
  - Remplacé localStorage par `patientService` + async/await

---

## 👨‍⚕️ FONCTIONNALITÉ : GESTION DOCTEURS

### Backend
- **Fichier** : `hopital-back/controllers/doctorController.js`
  - Fonction `getAllDoctors()`, `createDoctor()`, `updateDoctor()`, `deleteDoctor()`

- **Fichier** : `hopital-back/routes/doctorRoutes.js`
  - Routes CRUD `/api/doctors`
  - Protection : admin uniquement

- **Fichier** : `hopital-back/data/doctors.json`
  - Liste des docteurs

### Frontend
- **Fichier** : `font-hopital/src/services/doctorServices.js`
  - Fonctions CRUD qui appellent l'API

- **Fichier** : `font-hopital/src/views/admin/AdminDoctor.vue`
  - Remplacé localStorage par `doctorService`

---

## 🧑‍💼 FONCTIONNALITÉ : GESTION RÉCEPTIONNISTES

### Backend
- **Fichier** : `hopital-back/controllers/receptionistController.js`
  - Fonction `getAllReceptionists()`, `createReceptionist()`, `updateReceptionist()`, `deleteReceptionist()`

- **Fichier** : `hopital-back/routes/receptionistRoutes.js`
  - Routes CRUD `/api/receptionists`
  - Protection : admin uniquement

- **Fichier** : `hopital-back/data/receptionists.json`
  - Liste des réceptionnistes

### Frontend
- **Fichier** : `font-hopital/src/services/receptionistServices.js`
  - Fonctions CRUD qui appellent l'API

- **Fichier** : `font-hopital/src/views/admin/ReceptionnistAdmin.vue`
  - Remplacé localStorage par `receptionistService`

---

## 🛏️ FONCTIONNALITÉ : GESTION CHAMBRES

### Backend
- **Fichier** : `hopital-back/controllers/roomController.js`
  - Fonction `getAllRooms()`, `createRoom()`, `updateRoom()`, `deleteRoom()`

- **Fichier** : `hopital-back/routes/roomRoutes.js`
  - Routes CRUD `/api/rooms`
  - Protection : admin + receptionist

- **Fichier** : `hopital-back/data/rooms.json`
  - Liste des chambres

### Frontend
- **Fichier** : `font-hopital/src/services/roomServices.js`
  - Fonctions CRUD qui appellent l'API

- **Fichier** : `font-hopital/src/views/admin/RoomsAdmin.vue`
  - Remplacé localStorage par `roomService`

---

## 📅 FONCTIONNALITÉ : GESTION RENDEZ-VOUS

### Backend
- **Fichier** : `hopital-back/controllers/appointmentController.js`
  - Fonction `getAllAppointments()`, `createAppointment()`, `updateAppointment()`, `deleteAppointment()`

- **Fichier** : `hopital-back/routes/appointmentRoutes.js`
  - Routes CRUD `/api/appointments`
  - Protection : tous les rôles authentifiés

- **Fichier** : `hopital-back/data/appointments.json`
  - Liste des rendez-vous

### Frontend
- **Fichier** : `font-hopital/src/services/appointmentServices.js`
  - Fonctions CRUD qui appellent l'API

- **Fichier** : `font-hopital/src/views/admin/AppointmentsAdmin.vue`
  - Remplacé localStorage par `appointmentService`

- **Fichier** : `font-hopital/src/views/reception/ApointmentsReception.vue`
  - Remplacé localStorage par `appointmentService`

---

## 📋 FONCTIONNALITÉ : GESTION LOGS

### Backend
- **Fichier** : `hopital-back/controllers/logController.js`
  - Fonction `getAllLogs()`, `createLog()`, `deleteLog()`

- **Fichier** : `hopital-back/routes/logRoutes.js`
  - Routes `/api/logs`
  - Protection : admin (lecture/suppression), tous (création)

- **Fichier** : `hopital-back/data/logs.json`
  - Liste des logs

### Frontend
- **Fichier** : `font-hopital/src/services/logServices.js`
  - Fonctions qui appellent l'API

- **Fichier** : `font-hopital/src/views/admin/AdminLog.vue`
  - Remplacé localStorage par `logService`

---

## 🔧 FICHIERS UTILITAIRES

### Backend
- **Fichier** : `hopital-back/utils/fileHelper.js`
  - Fonction `readJsonFile()` : Lit un fichier JSON
  - Fonction `writeJsonFile()` : Écrit dans un fichier JSON

- **Fichier** : `hopital-back/middlewares/authMiddleware.js`
  - Middleware `isAuthenticated` : Vérifie si connecté
  - Middleware `isAdmin` : Vérifie si admin
  - Middleware `hasRole(...roles)` : Vérifie les rôles

### Frontend
- **Fichier** : `font-hopital/src/config/api.js`
  - Constante `API_BASE_URL` : URL du backend

- **Fichier** : `font-hopital/src/utils/apiHelper.js`
  - Fonction `fetchWithAuth()` : Ajoute automatiquement le header Authorization

---

## ✅ CE QUI EST FAIT

- Login
- Gestion utilisateurs (admin)
- Gestion patients (admin)
- Gestion docteurs (admin)
- Gestion réceptionnistes (admin)
- Gestion chambres (admin)
- Gestion rendez-vous (admin + réception)
- Gestion logs (admin)

## ⏳ CE QUI RESTE À FAIRE

### Vues Docteur à migrer :
- `font-hopital/src/views/doctor/DashboardDoctor.vue`
- `font-hopital/src/views/doctor/AppointmentsDoctor.vue`
- `font-hopital/src/views/doctor/MyPatients.vue`
- `font-hopital/src/views/doctor/DoctorAppoint.vue`
- `font-hopital/src/views/doctor/DoctorDetails.vue`

### Vues Réceptionniste à migrer :
- `font-hopital/src/views/reception/DashboardReception.vue`
- `font-hopital/src/views/reception/Patients.vue`
- `font-hopital/src/views/reception/RoomsReception.vue`

**Pattern** : Remplacer localStorage par les services existants + ajouter async/await
