# 🎯 RÉSUMÉ ULTRA-RAPIDE DU PROJET

## 📦 ARCHITECTURE

```
Frontend (Vue.js)          Backend (Node.js)
     ↓                           ↓
  Services  ←→ API REST ←→  Routes
     ↓                           ↓
apiHelper                   Middlewares
     ↓                           ↓
  Config                    Controllers
                                 ↓
                            Fichiers JSON
```

## 🔑 FICHIERS CLÉS COMMENTÉS

### Backend
✅ `hopital-back/utils/fileHelper.js` - Lire/écrire JSON
✅ `hopital-back/middlewares/authMiddleware.js` - Sécurité
✅ `hopital-back/controllers/authController.js` - Logique login/users
✅ `hopital-back/routes/authRoutes.js` - URLs

### Frontend
✅ `font-hopital/src/config/api.js` - URL backend
✅ `font-hopital/src/utils/apiHelper.js` - Ajouter token
✅ `font-hopital/src/services/userServices.js` - Appeler API

### Tests
✅ `test-api.js` - Tester le backend

## 🚀 FLUX COMPLET

1. User clique "Login"
2. LoginView.vue → auth.js
3. auth.js → userServices.login()
4. userServices → apiHelper.fetchWithAuth()
5. apiHelper → http://localhost:3002/api/auth/login
6. authRoutes reçoit la requête
7. authController.login() vérifie users.json
8. Retourne token (userId)
9. Frontend stocke token
10. Toutes requêtes suivantes incluent token
11. authMiddleware vérifie token + rôle
12. Controller traite si autorisé
13. Lit/écrit dans JSON
14. Renvoie réponse

## ⏱️ PROCHAINE ÉTAPE: TESTER (15 min)

```bash
# Terminal 1
cd hopital-back
npm run dev

# Terminal 2
cd font-hopital
npm run dev
```

Ouvre http://localhost:5173
Login: admin / 123

Teste: Créer/modifier/supprimer docteurs, patients, chambres, rendez-vous
