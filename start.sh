#!/bin/bash

echo "🚀 Démarrage du Système de Gestion Universitaire"
echo "================================================"

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez installer Node.js d'abord."
    exit 1
fi

# Vérifier si npm est installé
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé. Veuillez installer npm d'abord."
    exit 1
fi

echo "✅ Node.js et npm sont installés"

# Installer les dépendances si nécessaire
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
else
    echo "✅ Dépendances déjà installées"
fi

# Démarrer l'application
echo "🎯 Démarrage de l'application..."
echo ""
echo "📱 L'application sera accessible sur: http://localhost:3000"
echo ""
echo "🔐 Comptes de démonstration:"
echo "   Étudiant: student@university.com / demo123"
echo "   Enseignant: teacher@university.com / demo123"
echo "   Admin: admin@university.com / demo123"
echo ""

npm run dev

