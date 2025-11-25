#!/bin/bash

echo "🔥 Déploiement Firebase - IST University"
echo "========================================="
echo ""

# Étape 1 : Connexion à Firebase
echo "📝 Étape 1 : Connexion à Firebase..."
echo "Une fenêtre de navigateur va s'ouvrir pour vous connecter."
firebase login

# Étape 2 : Lister les projets disponibles
echo ""
echo "📋 Étape 2 : Vos projets Firebase disponibles :"
firebase projects:list

# Étape 3 : Demander l'ID du projet
echo ""
echo "📝 Veuillez copier l'ID du projet que vous voulez utiliser (colonne 'Project ID')"
echo "Exemple : ist-university-123abc"
read -p "Entrez l'ID du projet Firebase : " PROJECT_ID

# Étape 4 : Configurer le projet
echo ""
echo "⚙️ Configuration du projet $PROJECT_ID..."
firebase use $PROJECT_ID

# Étape 5 : Déployer
echo ""
echo "🚀 Déploiement en cours..."
firebase deploy --only hosting

echo ""
echo "✅ Déploiement terminé !"
echo "🌐 Votre site est maintenant en ligne !"
echo ""


