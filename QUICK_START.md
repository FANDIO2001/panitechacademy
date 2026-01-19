# 🚀 Guide de Démarrage Rapide

## Installation et Lancement

### Windows (PowerShell)

```powershell
# 1. Aller dans le dossier nextjs-app
cd nextjs-app

# 2. Lancer le script d'installation
.\install.ps1

# 3. Configurer .env.local
# Éditer .env.local et configurer :
# - DATABASE_URL (connexion MySQL)
# - NEXTAUTH_SECRET (générer avec: openssl rand -base64 32)

# 4. Générer le client Prisma
npm run db:generate

# 5. Synchroniser la base de données
npm run db:push

# 6. Lancer le projet
npm run dev
```

### Linux/Mac

```bash
# 1. Aller dans le dossier nextjs-app
cd nextjs-app

# 2. Rendre le script exécutable
chmod +x install.sh

# 3. Lancer le script d'installation
./install.sh

# 4. Configurer .env.local
# Éditer .env.local et configurer :
# - DATABASE_URL (connexion MySQL)
# - NEXTAUTH_SECRET (générer avec: openssl rand -base64 32)

# 5. Générer le client Prisma
npm run db:generate

# 6. Synchroniser la base de données
npm run db:push

# 7. Lancer le projet
npm run dev
```

### Installation Manuelle

```bash
# 1. Installer les dépendances
npm install

# 2. Créer .env.local
cp env.example .env.local

# 3. Configurer .env.local
# Éditer .env.local avec vos paramètres

# 4. Générer Prisma Client
npm run db:generate

# 5. Synchroniser la DB
npm run db:push

# 6. Lancer
npm run dev
```

## ⚙️ Configuration Minimale Requise

Dans `.env.local`, configurer au minimum :

```env
# Base de données (OBLIGATOIRE)
DATABASE_URL="mysql://root:password@localhost:3306/panitech_academy"

# NextAuth (OBLIGATOIRE)
NEXTAUTH_SECRET="votre-secret-genere-avec-openssl"
NEXTAUTH_URL="http://localhost:3000"

# Application
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NODE_ENV="development"
```

## 🔑 Générer NEXTAUTH_SECRET

### Windows (PowerShell)
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
```

### Linux/Mac
```bash
openssl rand -base64 32
```

## ✅ Vérification

Une fois lancé, l'application devrait être accessible sur :
- **Frontend** : http://localhost:3000
- **Prisma Studio** : `npm run db:studio` (optionnel)

## 🐛 Problèmes Courants

### Erreur de connexion à la base de données
- Vérifier que MySQL est démarré
- Vérifier les identifiants dans `DATABASE_URL`
- Vérifier que la base `panitech_academy` existe

### Erreur Prisma
```bash
npm run db:generate
npm run db:push
```

### Port 3000 déjà utilisé
Modifier dans `package.json` :
```json
"dev": "next dev -p 3001"
```

## 📚 Documentation

- Voir `INSTALLATION.md` pour plus de détails
- Voir `PHASES_ROADMAP.md` pour l'état du projet
