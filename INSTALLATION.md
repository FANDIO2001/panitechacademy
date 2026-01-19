# Guide d'Installation - PaniTech Academy Next.js

## 📋 Prérequis

- Node.js 18+ installé
- MySQL/MariaDB installé et configuré
- npm ou yarn

## 🚀 Installation

### 1. Installer les dépendances

```bash
cd nextjs-app
npm install
```

### 2. Configuration de l'environnement

Copier le fichier `env.example` vers `.env.local` :

```bash
cp env.example .env.local
```

### 3. Configurer les variables d'environnement

Éditer `.env.local` et configurer :

#### Variables OBLIGATOIRES :

```env
# Base de données MySQL
DATABASE_URL="mysql://user:password@localhost:3306/panitech_academy"

# NextAuth
NEXTAUTH_SECRET=your-secret-key-here-generate-with-openssl-rand-base64-32
NEXTAUTH_URL=http://localhost:3000

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

#### Générer NEXTAUTH_SECRET :

```bash
openssl rand -base64 32
```

#### Variables OPTIONNELLES (pour fonctionnalités avancées) :

- OAuth (Google, Facebook, LinkedIn)
- Paiements (Stripe, PayPal, Razorpay)
- Email (SMTP)
- AWS S3
- reCAPTCHA

### 4. Générer le client Prisma

```bash
npm run db:generate
```

### 5. Synchroniser la base de données

```bash
npm run db:push
```

Ou utiliser les migrations :

```bash
npm run db:migrate
```

## 🏃 Lancer le projet

### Mode développement

```bash
npm run dev
```

L'application sera accessible sur : http://localhost:3000

### Mode production

```bash
npm run build
npm start
```

## 🔧 Commandes utiles

- `npm run dev` - Lancer en mode développement
- `npm run build` - Construire pour la production
- `npm run start` - Lancer en mode production
- `npm run lint` - Vérifier le code
- `npm run type-check` - Vérifier les types TypeScript
- `npm run db:generate` - Générer le client Prisma
- `npm run db:push` - Synchroniser le schéma avec la DB
- `npm run db:migrate` - Créer une migration
- `npm run db:studio` - Ouvrir Prisma Studio

## ⚠️ Problèmes courants

### Erreur de connexion à la base de données

Vérifier :
1. MySQL est démarré
2. Les identifiants dans `DATABASE_URL` sont corrects
3. La base de données `panitech_academy` existe

### Erreur Prisma

```bash
npm run db:generate
npm run db:push
```

### Port déjà utilisé

Changer le port dans `package.json` :
```json
"dev": "next dev -p 3001"
```

## 📝 Notes

- Le fichier `.env.local` ne doit pas être commité (déjà dans `.gitignore`)
- Pour la production, utiliser `.env.production`
- Vérifier que toutes les dépendances sont installées avec `npm install`
