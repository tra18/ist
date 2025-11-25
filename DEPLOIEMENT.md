# Guide de Déploiement - IST University

Le build de production a été créé avec succès dans le dossier `dist/` ! 🎉

Voici 3 options pour déployer votre application :

---

## 🔥 Option 1 : Firebase Hosting (Recommandé)

### Avantages
- ✅ Gratuit
- ✅ SSL automatique
- ✅ CDN mondial
- ✅ Déjà configuré dans le projet

### Étapes

1. **Installer Firebase CLI** (si pas déjà fait)
```bash
npm install -g firebase-tools
```

2. **Se connecter à Firebase**
```bash
firebase login
```

3. **Initialiser Firebase** (ou utiliser la config existante)
```bash
firebase init hosting
```
Choisir :
- `dist` comme dossier public
- Single-page app : **Oui**
- Ne pas écraser index.html : **Non**

4. **Déployer**
```bash
firebase deploy --only hosting
```

5. **Votre site sera en ligne à** : `https://ist-university.web.app`

---

## ⚡ Option 2 : Vercel (Le plus simple)

### Avantages
- ✅ Déploiement en 1 clic
- ✅ Gratuit
- ✅ Domaine personnalisé gratuit
- ✅ SSL automatique

### Étapes

**Méthode A : Via le site web (RECOMMANDÉ)**
1. Allez sur [vercel.com](https://vercel.com)
2. Connectez-vous avec GitHub/GitLab/Bitbucket
3. Cliquez sur "New Project"
4. Importez votre dépôt Git
5. Vercel détecte automatiquement Vite
6. Cliquez sur "Deploy"
7. ✅ Site en ligne en 2 minutes !

**Méthode B : Via CLI**
```bash
# Installer Vercel CLI
npm install -g vercel

# Se connecter
vercel login

# Déployer
vercel

# Pour déployer en production
vercel --prod
```

---

## 🌐 Option 3 : Netlify

### Avantages
- ✅ Gratuit
- ✅ Drag & drop simple
- ✅ SSL automatique

### Étapes

**Méthode A : Drag & Drop (PLUS SIMPLE)**
1. Allez sur [netlify.com](https://netlify.com)
2. Cliquez sur "Add new site" > "Deploy manually"
3. Glissez-déposez le dossier `dist/` dans la zone
4. ✅ Site en ligne immédiatement !

**Méthode B : Via CLI**
```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Se connecter
netlify login

# Déployer
netlify deploy

# Pour déployer en production
netlify deploy --prod
```

---

## 📦 Option 4 : GitHub Pages

### Étapes

1. **Installer gh-pages**
```bash
npm install --save-dev gh-pages
```

2. **Ajouter dans package.json** (dans "scripts")
```json
"deploy": "npm run build && gh-pages -d dist"
```

3. **Déployer**
```bash
npm run deploy
```

4. **Configurer GitHub Pages**
- Allez dans Settings > Pages de votre repo
- Source : branche `gh-pages`

---

## 🚀 Commandes Rapides

### Build de production
```bash
npm run build
```

### Prévisualiser le build local
```bash
npm run preview
```

### Redéployer (après modifications)
```bash
npm run build
# Puis utiliser la commande de déploiement de votre plateforme choisie
```

---

## ✅ Checklist Avant Déploiement

- [x] Build créé avec succès
- [x] Fichiers de configuration créés (.firebaserc, firebase.json, vercel.json, netlify.toml)
- [ ] Choisir une plateforme de déploiement
- [ ] Créer un compte sur la plateforme
- [ ] Déployer !

---

## 🎯 Recommandation Finale

**Pour débutant** : Utilisez **Vercel** (via le site web) - c'est le plus simple !

**Pour ce projet** : Utilisez **Firebase Hosting** - déjà configuré et parfait pour ce type d'app.

**Le plus rapide** : Utilisez **Netlify Drag & Drop** - glissez le dossier `dist/` et c'est fait !

---

## 🔗 Après le Déploiement

Votre site sera accessible à une URL du type :
- Firebase : `https://ist-university.web.app`
- Vercel : `https://ist-university.vercel.app`
- Netlify : `https://ist-university.netlify.app`

Vous pourrez ensuite configurer un **domaine personnalisé** (gratuit sur toutes les plateformes) !

---

## 📝 Notes

- Le dossier `dist/` contient votre application prête à être déployée
- Tous les fichiers de configuration sont déjà créés
- L'application fonctionne en mode démo (pas besoin de Firebase Auth pour le moment)

**Bonne chance ! 🚀**


