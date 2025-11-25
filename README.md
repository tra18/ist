# Institut Supérieur de Technologie (IST)

Une application web moderne et complète pour la gestion universitaire, développée avec React et Firebase. Le site comprend un portail public institutionnel et un système de gestion interne pour étudiants, enseignants et administrateurs.

## 🎯 Fonctionnalités

### 🌐 Portail Public (Nouveau!)
- **Page d'Accueil** : Présentation moderne de l'université avec statistiques, témoignages d'étudiants
- **Page À Propos** : Histoire de l'université (1985-2025), mission, vision, valeurs et réalisations
- **Page Facultés** : Présentation détaillée des 8 facultés (Informatique, Ingénierie, Commerce, Médecine, Sciences, Droit, Arts, Économie)
- **Page Campus** : Galerie virtuelle du campus, infrastructures, installations sportives, bibliothèque
- **Inscription** : Formulaire multi-étapes pour nouveaux étudiants (informations personnelles, coordonnées, choix académique)
- **Navigation** : Menu sticky responsive avec tous les liens accessibles

### 👨‍🎓 Gestion des Étudiants
- Tableau de bord personnel avec statistiques
- Consultation des cours et programmes
- Suivi des notes et évaluations
- Profil personnel modifiable
- Téléchargement de documents académiques

### 👨‍🏫 Gestion des Enseignants
- Tableau de bord enseignant avec analytics
- Gestion des cours et étudiants
- Publication et correction des notes
- Planning des cours et heures de bureau
- Profil académique complet

### 👨‍💼 Administration
- Tableau de bord administratif global
- Gestion complète des étudiants
- Gestion des enseignants et départements
- Supervision des cours et programmes
- Rapports et analytics détaillés
- Gestion du budget et des ressources

## 🚀 Technologies Utilisées

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Routing**: React Router DOM
- **Forms**: React Hook Form

## 🗺️ Structure du Site

### Pages Publiques
- `/` - Page d'accueil institutionnelle
- `/about` - À propos de l'IST
- `/faculties` - Nos 8 facultés
- `/campus` - Visite virtuelle du campus
- `/register` - Inscription nouveaux étudiants
- `/login` - Connexion (accès espace personnel)

### Pages Authentifiées
- `/student/*` - Espace étudiant (dashboard, profil, cours, notes)
- `/teacher/*` - Espace enseignant (dashboard, cours, étudiants)
- `/admin/*` - Espace administrateur (gestion complète)

## 📦 Installation

1. **Cloner le projet**
```bash
git clone <repository-url>
cd IST
```

2. **Installer les dépendances**
```bash
npm install
# ou utiliser un cache temporaire si problème de permissions
npm install --cache=/tmp/npm-cache
```

3. **Configurer Firebase**
   - Créer un projet Firebase
   - Configurer Authentication et Firestore
   - Mettre à jour les clés dans `src/contexts/AuthContext.jsx`

4. **Lancer l'application**
```bash
# Méthode 1 : Script automatisé
./start.sh

# Méthode 2 : Commande directe
npm run dev
```

L'application sera accessible sur `http://localhost:3000` ou `http://localhost:5173`

## 🔐 Comptes de Démonstration

### Étudiant
- **Email**: `student@university.com`
- **Mot de passe**: `demo123`

### Enseignant
- **Email**: `teacher@university.com`
- **Mot de passe**: `demo123`

### Administrateur
- **Email**: `admin@university.com`
- **Mot de passe**: `demo123`

## 📱 Interface Utilisateur

### Design Moderne
- Interface responsive et intuitive
- Thème cohérent inspiré de l'UNIGE
- Animations et transitions fluides
- Composants réutilisables

### Navigation
- Sidebar responsive avec navigation par rôle
- Breadcrumbs et indicateurs de page
- Recherche et filtres avancés
- Actions rapides contextuelles

### Tableaux de Bord
- **Étudiant**: Notes, cours, présence, annonces
- **Enseignant**: Classes, étudiants, corrections, analytics
- **Admin**: Statistiques globales, gestion, rapports

## 🗂️ Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   └── Layout.jsx      # Layout principal avec sidebar
├── contexts/           # Contextes React
│   └── AuthContext.jsx # Gestion de l'authentification
├── pages/              # Pages de l'application
│   ├── student/        # Pages étudiant
│   ├── teacher/        # Pages enseignant
│   ├── admin/          # Pages administration
│   └── Login.jsx       # Page de connexion
├── App.jsx             # Composant principal
├── main.jsx            # Point d'entrée
└── index.css           # Styles globaux
```

## 🔧 Scripts Disponibles

```bash
npm run dev      # Démarrer le serveur de développement
npm run build    # Construire pour la production
npm run preview  # Prévisualiser la build
npm run lint     # Linter le code
```

## 📊 Fonctionnalités Clés

### Analytics et Rapports
- Graphiques interactifs avec Recharts
- Statistiques en temps réel
- Export de données
- Tableaux de bord personnalisés

### Gestion Académique
- Suivi des notes et évaluations
- Calcul automatique des moyennes
- Gestion des crédits et progression
- Calendrier académique

### Communication
- Système de notifications
- Annonces et alertes
- Messagerie interne
- Rapports automatiques

## 🎨 Personnalisation

### Thème
Le design peut être personnalisé via `tailwind.config.js` :
- Couleurs principales et secondaires
- Typographie
- Espacements et bordures
- Animations

### Données
Les données de démonstration peuvent être remplacées par de vraies données Firebase :
- Configuration Firestore
- Règles de sécurité
- Authentification personnalisée

## 🚀 Déploiement

### Firebase Hosting
```bash
npm run build
firebase deploy
```

### Autres Plateformes
L'application peut être déployée sur :
- Vercel
- Netlify
- AWS Amplify
- Heroku

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Commiter vos changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📞 Support

Pour toute question ou support :
- Créer une issue sur GitHub
- Contacter l'équipe de développement
- Consulter la documentation Firebase

---

**Développé avec ❤️ pour l'éducation moderne**
