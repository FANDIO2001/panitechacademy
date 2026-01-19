#!/bin/bash
# Script d'installation pour Linux/Mac
# PaniTech Academy Next.js

echo "========================================"
echo "Installation PaniTech Academy Next.js"
echo "========================================"
echo ""

# Vérifier Node.js
echo "Vérification de Node.js..."
if ! command -v node &> /dev/null; then
    echo "ERREUR: Node.js n'est pas installé!"
    echo "Veuillez installer Node.js depuis https://nodejs.org/"
    exit 1
fi
echo "Node.js version: $(node --version)"
echo ""

# Vérifier npm
echo "Vérification de npm..."
if ! command -v npm &> /dev/null; then
    echo "ERREUR: npm n'est pas installé!"
    exit 1
fi
echo "npm version: $(npm --version)"
echo ""

# Créer .env.local si n'existe pas
echo "Configuration de l'environnement..."
if [ ! -f .env.local ]; then
    if [ -f env.example ]; then
        cp env.example .env.local
        echo ".env.local créé depuis env.example"
        echo "IMPORTANT: Veuillez éditer .env.local et configurer vos variables!"
    else
        echo "ATTENTION: env.example n'existe pas!"
    fi
else
    echo ".env.local existe déjà"
fi
echo ""

# Installer les dépendances
echo "Installation des dépendances npm..."
echo "Cela peut prendre quelques minutes..."
npm install
if [ $? -ne 0 ]; then
    echo "ERREUR lors de l'installation des dépendances!"
    exit 1
fi
echo "Dépendances installées avec succès!"
echo ""

# Générer Prisma Client
echo "Génération du client Prisma..."
npm run db:generate
if [ $? -ne 0 ]; then
    echo "ATTENTION: Erreur lors de la génération du client Prisma"
    echo "Assurez-vous que DATABASE_URL est configuré dans .env.local"
fi
echo ""

echo "========================================"
echo "Installation terminée!"
echo "========================================"
echo ""
echo "Prochaines étapes:"
echo "1. Éditer .env.local et configurer DATABASE_URL et NEXTAUTH_SECRET"
echo "2. Générer NEXTAUTH_SECRET: openssl rand -base64 32"
echo "3. Synchroniser la base de données: npm run db:push"
echo "4. Lancer le projet: npm run dev"
echo ""
