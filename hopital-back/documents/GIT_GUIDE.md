# 📘 Guide Git - Mise en ligne du projet

## 🎯 Étapes pour mettre votre projet sur GitHub

### 1️⃣ Créer un dépôt sur GitHub

1. Aller sur [GitHub](https://github.com)
2. Cliquer sur le bouton **"New"** ou **"+"** → **"New repository"**
3. Remplir les informations:
   - **Repository name**: `hopital-management-system` (ou votre choix)
   - **Description**: "Système de gestion hospitalière avec Vue.js et Node.js"
   - **Visibilité**: Public ou Private
   - ⚠️ **NE PAS** cocher "Initialize with README" (on a déjà un README)
4. Cliquer sur **"Create repository"**
5. **Copier l'URL** du dépôt (ex: `https://github.com/votre-username/hopital-management-system.git`)

---

### 2️⃣ Initialiser Git localement

Ouvrir le terminal dans le dossier racine du projet (`hopital/`):

```bash
# Vérifier si Git est installé
git --version

# Si Git n'est pas installé, télécharger depuis: https://git-scm.com/
```

---

### 3️⃣ Configurer Git (première fois uniquement)

```bash
# Configurer votre nom
git config --global user.name "Votre Nom"

# Configurer votre email
git config --global user.email "votre-email@example.com"

# Vérifier la configuration
git config --list
```

---

### 4️⃣ Initialiser le dépôt local

```bash
# Dans le dossier racine du projet (hopital/)
cd C:\Users\HP\Documents\hopital

# Initialiser Git
git init

# Vérifier le statut
git status
```

---

### 5️⃣ Ajouter les fichiers

```bash
# Ajouter tous les fichiers
git add .

# Vérifier ce qui va être commité
git status
```

**Vous devriez voir:**
- ✅ Fichiers en vert = prêts à être commités
- ❌ Fichiers en rouge = ignorés ou non ajoutés

---

### 6️⃣ Faire le premier commit

```bash
# Créer le premier commit
git commit -m "Initial commit: Système de gestion hospitalière complet"

# Vérifier l'historique
git log --oneline
```

---

### 7️⃣ Lier au dépôt GitHub

```bash
# Ajouter le dépôt distant (remplacer par VOTRE URL)
git remote add origin https://github.com/votre-username/hopital-management-system.git

# Vérifier le dépôt distant
git remote -v
```

---

### 8️⃣ Pousser vers GitHub

```bash
# Renommer la branche en 'main' (si nécessaire)
git branch -M main

# Pousser vers GitHub
git push -u origin main
```

**Si demandé:**
- Entrer votre username GitHub
- Entrer votre mot de passe ou Personal Access Token

---

### 9️⃣ Vérifier sur GitHub

1. Aller sur votre dépôt GitHub
2. Rafraîchir la page
3. Vous devriez voir tous vos fichiers! 🎉

---

## 🔄 Commandes Git Courantes

### Après avoir fait des modifications

```bash
# Voir les fichiers modifiés
git status

# Ajouter les fichiers modifiés
git add .
# ou ajouter un fichier spécifique
git add chemin/vers/fichier.js

# Commiter les changements
git commit -m "Description des changements"

# Pousser vers GitHub
git push
```

---

### Créer une nouvelle branche

```bash
# Créer et basculer vers une nouvelle branche
git checkout -b feature/nouvelle-fonctionnalite

# Faire vos modifications...

# Commiter
git add .
git commit -m "Ajout de la nouvelle fonctionnalité"

# Pousser la branche
git push -u origin feature/nouvelle-fonctionnalite
```

---

### Fusionner une branche

```bash
# Retourner sur main
git checkout main

# Fusionner la branche
git merge feature/nouvelle-fonctionnalite

# Pousser
git push
```

---

### Récupérer les dernières modifications

```bash
# Récupérer et fusionner
git pull

# ou en deux étapes
git fetch
git merge origin/main
```

---

## 📝 Messages de Commit Recommandés

### Format
```
type: description courte

Description détaillée (optionnelle)
```

### Types courants
- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation
- `style:` Formatage, style
- `refactor:` Refactorisation du code
- `test:` Ajout de tests
- `chore:` Tâches de maintenance

### Exemples
```bash
git commit -m "feat: Ajout de la gestion des chambres"
git commit -m "fix: Correction du bug de connexion"
git commit -m "docs: Mise à jour du README"
git commit -m "refactor: Amélioration du service patient"
```

---

## 🔐 Authentification GitHub

### Option 1: HTTPS avec Personal Access Token (Recommandé)

1. Aller sur GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Cliquer sur "Generate new token (classic)"
3. Donner un nom: "Hopital Project"
4. Cocher les permissions: `repo` (tous)
5. Générer et **COPIER LE TOKEN** (vous ne le reverrez plus!)
6. Utiliser le token comme mot de passe lors du `git push`

### Option 2: SSH

```bash
# Générer une clé SSH
ssh-keygen -t ed25519 -C "votre-email@example.com"

# Copier la clé publique
cat ~/.ssh/id_ed25519.pub

# Ajouter sur GitHub → Settings → SSH and GPG keys → New SSH key
```

---

## 🚫 Fichiers à NE PAS Commiter

Ces fichiers sont déjà dans `.gitignore`:
- ❌ `node_modules/` - Dépendances (trop lourd)
- ❌ `.env` - Variables d'environnement sensibles
- ❌ `dist/` - Fichiers de build
- ❌ `.DS_Store` - Fichiers système Mac
- ❌ `*.log` - Fichiers de logs

---

## 🆘 Problèmes Courants

### Erreur: "fatal: not a git repository"
```bash
# Vous n'êtes pas dans le bon dossier
cd C:\Users\HP\Documents\hopital
git init
```

### Erreur: "remote origin already exists"
```bash
# Supprimer l'ancien remote
git remote remove origin

# Ajouter le nouveau
git remote add origin https://github.com/votre-username/repo.git
```

### Erreur: "failed to push some refs"
```bash
# Récupérer d'abord les changements distants
git pull origin main --rebase

# Puis pousser
git push
```

### Annuler le dernier commit (avant push)
```bash
# Garder les modifications
git reset --soft HEAD~1

# Supprimer les modifications
git reset --hard HEAD~1
```

### Voir les différences
```bash
# Voir les modifications non commitées
git diff

# Voir les modifications d'un fichier
git diff chemin/vers/fichier.js
```

---

## 📊 Workflow Recommandé

### Pour travailler seul
```bash
# 1. Faire des modifications
# 2. Vérifier
git status

# 3. Ajouter
git add .

# 4. Commiter
git commit -m "Description"

# 5. Pousser
git push
```

### Pour travailler en équipe
```bash
# 1. Récupérer les dernières modifications
git pull

# 2. Créer une branche
git checkout -b feature/ma-fonctionnalite

# 3. Faire des modifications
# 4. Commiter
git add .
git commit -m "feat: Ma fonctionnalité"

# 5. Pousser la branche
git push -u origin feature/ma-fonctionnalite

# 6. Créer une Pull Request sur GitHub
# 7. Après validation, fusionner sur main
```

---

## 🎓 Ressources Utiles

- [Documentation Git officielle](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [Visualiser Git](https://git-school.github.io/visualizing-git/)

---

## ✅ Checklist Avant de Pousser

- [ ] Le code fonctionne localement
- [ ] Les tests passent (si vous en avez)
- [ ] Le `.gitignore` est configuré
- [ ] Les fichiers sensibles ne sont pas inclus
- [ ] Le message de commit est clair
- [ ] La documentation est à jour

---

## 🎉 Félicitations!

Votre projet est maintenant sur GitHub! 

**URL de votre projet:**
`https://github.com/votre-username/hopital-management-system`

**Partagez-le:**
- Ajoutez le lien dans votre CV
- Partagez sur LinkedIn
- Montrez-le à vos collègues

---

**Besoin d'aide?** Consultez la [documentation GitHub](https://docs.github.com/) ou ouvrez une issue!
