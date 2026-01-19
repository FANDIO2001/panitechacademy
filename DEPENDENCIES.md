# Guide des Dépendances

Ce document explique les dépendances principales du projet et leur utilisation.

## 📦 Dépendances Principales

### Core Framework
- **next** (^14.2.0) - Framework React avec App Router
- **react** (^18.3.0) - Bibliothèque React
- **react-dom** (^18.3.0) - Rendu React côté client

### Base de Données
- **@prisma/client** (^5.19.0) - Client Prisma ORM
- **prisma** (^5.19.0) - CLI Prisma pour migrations

### Authentification
- **next-auth** (^5.0.0-beta.25) - Solution d'authentification pour Next.js
- **bcryptjs** (^2.4.3) - Hachage de mots de passe

### Validation & Formulaires
- **zod** (^3.23.0) - Validation de schémas TypeScript
- **react-hook-form** (^7.52.0) - Gestion de formulaires performante
- **@hookform/resolvers** (^3.9.0) - Résolveurs pour react-hook-form (Zod)

### Paiements
- **stripe** (^17.0.0) - SDK Stripe côté serveur
- **@stripe/stripe-js** (^4.0.0) - SDK Stripe côté client
- **razorpay** (^2.9.2) - SDK Razorpay
- **@paypal/react-paypal-js** (^8.1.3) - SDK PayPal React

### UI & Styling
- **tailwindcss** (^3.4.0) - Framework CSS utility-first
- **lucide-react** (^0.427.0) - Bibliothèque d'icônes
- **class-variance-authority** (^0.7.0) - Gestion de variantes de classes
- **clsx** (^2.1.1) - Utilitaire pour combiner des classes
- **tailwind-merge** (^2.5.0) - Fusion intelligente de classes Tailwind

### State Management & Data Fetching
- **@tanstack/react-query** (^5.56.0) - Gestion de cache et requêtes
- **zustand** (^4.5.0) - State management léger
- **jotai** (^2.7.0) - State management atomique (alternative)

### Utilitaires
- **date-fns** (^3.6.0) - Manipulation de dates
- **sharp** (^0.33.0) - Traitement d'images (optimisation)
- **react-dropzone** (^14.2.0) - Upload de fichiers avec drag & drop
- **nodemailer** (^6.9.8) - Envoi d'emails
- **@aws-sdk/client-s3** (^3.540.0) - SDK AWS S3 pour stockage

### Médias & Contenu
- **react-player** (^2.14.1) - Lecteur vidéo universel (YouTube, Vimeo, etc.)
- **pdf-lib** (^1.17.1) - Manipulation de PDFs
- **jspdf** (^2.5.1) - Génération de PDFs

## 🔧 Dépendances de Développement

- **typescript** (^5.5.0) - Compilateur TypeScript
- **@types/node** (^20.14.0) - Types pour Node.js
- **@types/react** (^18.3.0) - Types pour React
- **@types/react-dom** (^18.3.0) - Types pour React DOM
- **@types/bcryptjs** (^2.4.6) - Types pour bcryptjs
- **@types/nodemailer** (^6.4.14) - Types pour nodemailer
- **@types/react-player** (^1.0.0) - Types pour react-player
- **eslint** (^8.57.0) - Linter JavaScript/TypeScript
- **eslint-config-next** (^14.2.0) - Configuration ESLint pour Next.js
- **postcss** (^8.4.0) - Traitement CSS
- **autoprefixer** (^10.4.0) - Ajout automatique de préfixes CSS

## 📝 Notes d'Installation

### Installation complète
```bash
cd nextjs-app
npm install
```

### Installation d'une dépendance spécifique
```bash
npm install <package-name>
```

### Mise à jour des dépendances
```bash
npm update
```

## 🔄 Gestion des Versions

Les versions sont fixées avec `^` pour permettre les mises à jour mineures automatiques. Pour des versions exactes, utilisez sans `^`.

## 🚨 Dépendances Optionnelles

Certaines dépendances peuvent être ajoutées selon les besoins :
- **@zoom/meetingsdk** - Pour intégration Zoom native
- **socket.io-client** - Pour fonctionnalités temps réel
- **react-pdf** - Pour affichage de PDFs
- **chart.js** ou **recharts** - Pour graphiques et analytics
