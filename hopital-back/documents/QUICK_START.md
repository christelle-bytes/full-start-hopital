# 🚀 Quick Start - Mise en ligne Git

## Commandes à exécuter (dans l'ordre)

### 1. Ouvrir le terminal dans le dossier du projet
```bash
cd C:\Users\HP\Documents\hopital
```

### 2. Initialiser Git
```bash
git init
```

### 3. Configurer Git (première fois uniquement)
```bash
git config --global user.name "Votre Nom"
git config --global user.email "votre-email@example.com"
```

### 4. Ajouter tous les fichiers
```bash
git add .
```

### 5. Faire le premier commit
```bash
git commit -m "Initial commit: Système de gestion hospitalière complet avec Vue.js et Node.js"
```

### 6. Créer un dépôt sur GitHub
1. Aller sur https://github.com
2. Cliquer sur "New repository"
3. Nom: `hopital-management-system`
4. Description: "Système de gestion hospitalière avec Vue.js et Node.js"
5. Public ou Private
6. NE PAS cocher "Initialize with README"
7. Créer le dépôt
8. **COPIER L'URL** (ex: `https://github.com/username/hopital-management-system.git`)

### 7. Lier au dépôt GitHub
```bash
# Remplacer par VOTRE URL
git remote add origin https://github.com/votre-username/hopital-management-system.git
```

### 8. Pousser vers GitHub
```bash
git branch -M main
git push -u origin main
```

### 9. Entrer vos identifiants GitHub
- Username: votre-username
- Password: votre-token (ou mot de passe)

### 10. ✅ C'est fait!
Aller sur `https://github.com/votre-username/hopital-management-system` pour voir votre projet!

---

## 📝 Pour les prochaines modifications

```bash
# 1. Faire vos modifications dans le code

# 2. Voir ce qui a changé
git status

# 3. Ajouter les fichiers modifiés
git add .

# 4. Commiter
git commit -m "Description de vos changements"

# 5. Pousser
git push
```

---

## 🆘 En cas de problème

Consultez le fichier **GIT_GUIDE.md** pour plus de détails!
