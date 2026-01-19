# Structure du Projet - Organisation par Fonctionnalités

Ce projet Next.js est organisé selon une architecture basée sur les fonctionnalités (Feature-Based Architecture) pour une meilleure maintenabilité et scalabilité.

## 📁 Structure des Dossiers

```
nextjs-app/
├── src/
│   ├── app/                          # App Router Next.js
│   │   ├── layout.tsx               # Layout racine
│   │   ├── page.tsx                 # Page d'accueil
│   │   ├── (auth)/                  # Routes d'authentification
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── (dashboard)/              # Routes protégées
│   │   │   ├── admin/
│   │   │   ├── instructor/
│   │   │   └── student/
│   │   └── api/                     # API Routes (si nécessaire)
│   │
│   ├── features/                    # 🎯 FONCTIONNALITÉS (Organisation principale)
│   │   ├── auth/                    # Authentification
│   │   │   ├── components/          # Composants React
│   │   │   │   └── login-form.tsx
│   │   │   ├── actions/             # Server Actions
│   │   │   │   └── login.ts
│   │   │   └── types.ts             # Types TypeScript
│   │   │
│   │   ├── courses/                 # Gestion des cours
│   │   │   ├── components/
│   │   │   │   └── course-card.tsx
│   │   │   ├── actions/
│   │   │   │   └── create-course.ts
│   │   │   └── types.ts
│   │   │
│   │   ├── payments/                # Paiements
│   │   │   ├── components/
│   │   │   │   └── payment-form.tsx
│   │   │   ├── actions/
│   │   │   │   └── process-payment.ts
│   │   │   └── types.ts
│   │   │
│   │   ├── users/                   # Gestion des utilisateurs
│   │   │   ├── components/
│   │   │   │   └── user-profile.tsx
│   │   │   ├── actions/
│   │   │   │   └── update-profile.ts
│   │   │   └── types.ts
│   │   │
│   │   ├── admin/                   # Administration
│   │   │   ├── components/
│   │   │   │   └── dashboard.tsx
│   │   │   ├── actions/
│   │   │   │   └── manage-users.ts
│   │   │   └── types.ts
│   │   │
│   │   ├── blog/                    # Blog
│   │   │   ├── components/
│   │   │   │   └── blog-post.tsx
│   │   │   ├── actions/
│   │   │   │   └── create-post.ts
│   │   │   └── types.ts
│   │   │
│   │   └── addons/                  # Addons (Fonctionnalités additionnelles)
│   │       ├── assignments/         # Devoirs
│   │       │   ├── components/
│   │       │   │   └── assignment-form.tsx
│   │       │   ├── actions/
│   │       │   │   └── submit-assignment.ts
│   │       │   └── types.ts
│   │       │
│   │       ├── certificates/        # Certificats
│   │       │   ├── components/
│   │       │   │   └── certificate-generator.tsx
│   │       │   ├── actions/
│   │       │   │   └── generate-certificate.ts
│   │       │   └── types.ts
│   │       │
│   │       ├── live-classes/        # Classes en direct
│   │       │   ├── components/
│   │       │   │   └── live-class-room.tsx
│   │       │   ├── actions/
│   │       │   │   └── create-live-class.ts
│   │       │   └── types.ts
│   │       │
│   │       ├── ebooks/              # Ebooks
│   │       │   ├── components/
│   │       │   │   └── ebook-reader.tsx
│   │       │   ├── actions/
│   │       │   │   └── purchase-ebook.ts
│   │       │   └── types.ts
│   │       │
│   │       └── course-bundles/      # Bundles de cours
│   │           ├── components/
│   │           │   └── bundle-card.tsx
│   │           ├── actions/
│   │           │   └── purchase-bundle.ts
│   │           └── types.ts
│   │
│   ├── components/                  # Composants partagés
│   │   ├── ui/                      # Composants UI réutilisables
│   │   │   ├── button.tsx
│   │   │   └── input.tsx
│   │   └── layout/                  # Composants de layout
│   │       ├── header.tsx
│   │       ├── footer.tsx
│   │       └── sidebar.tsx
│   │
│   ├── lib/                         # Bibliothèques et utilitaires
│   │   ├── db/                      # Configuration base de données
│   │   │   └── connection.ts
│   │   ├── auth/                    # Configuration authentification
│   │   │   └── config.ts
│   │   └── utils/                   # Fonctions utilitaires
│   │       └── cn.ts
│   │
│   ├── types/                       # Types TypeScript globaux
│   │   ├── database.ts
│   │   └── api.ts
│   │
│   └── hooks/                       # React Hooks personnalisés
│       ├── use-auth.ts
│       └── use-courses.ts
│
├── prisma/                          # Prisma ORM
│   └── schema.prisma
│
├── public/                          # Assets statiques
│   ├── images/
│   └── assets/
│
└── [config files]                   # Fichiers de configuration
```

## 🎯 Principes de l'Organisation par Fonctionnalités

### 1. **Isolation des Fonctionnalités**
Chaque fonctionnalité est autonome et contient :
- **components/** : Composants React spécifiques à la fonctionnalité
- **actions/** : Server Actions pour les opérations serveur
- **types.ts** : Types TypeScript spécifiques

### 2. **Séparation des Responsabilités**
- **features/** : Code métier organisé par domaine
- **components/** : Composants UI réutilisables
- **lib/** : Utilitaires et configurations partagées
- **types/** : Types globaux

### 3. **Scalabilité**
- Facile d'ajouter de nouvelles fonctionnalités
- Facile de modifier une fonctionnalité sans impacter les autres
- Code modulaire et maintenable

## 📋 Fonctionnalités Principales

### 🔐 Auth (Authentification)
- Connexion/Déconnexion
- Inscription
- OAuth (Google, Facebook, LinkedIn)
- Gestion des sessions

### 📚 Courses (Cours)
- Création/Édition/Suppression de cours
- Sections et leçons
- Quiz et questions
- Inscription aux cours
- Lecture de cours

### 💳 Payments (Paiements)
- Stripe
- PayPal
- Razorpay
- Paiement hors ligne
- Codes promo

### 👥 Users (Utilisateurs)
- Profil utilisateur
- Gestion des rôles
- Paramètres

### 🛠️ Admin (Administration)
- Dashboard
- Gestion des utilisateurs
- Gestion des cours
- Paramètres système
- Analytics

### 📝 Blog
- Articles
- Catégories
- Commentaires

### 🔌 Addons (Addons)
- **Assignments** : Devoirs
- **Certificates** : Certificats
- **Live Classes** : Classes en direct
- **Ebooks** : Livres électroniques
- **Course Bundles** : Bundles de cours
- Et autres...

## 🚀 Avantages de cette Structure

1. **Maintenabilité** : Code organisé et facile à trouver
2. **Scalabilité** : Facile d'ajouter de nouvelles fonctionnalités
3. **Collaboration** : Équipes peuvent travailler sur différentes fonctionnalités
4. **Testabilité** : Chaque fonctionnalité peut être testée indépendamment
5. **Réutilisabilité** : Composants partagés dans `components/ui/`

## 📝 Conventions de Nommage

- **Composants** : PascalCase (ex: `LoginForm.tsx`)
- **Actions** : kebab-case avec suffixe `-action` (ex: `login.ts`)
- **Types** : PascalCase (ex: `User`, `Course`)
- **Hooks** : camelCase avec préfixe `use-` (ex: `use-auth.ts`)
- **Fichiers** : kebab-case pour les actions, PascalCase pour les composants

## 🔄 Workflow de Développement

1. **Nouvelle fonctionnalité** : Créer un dossier dans `features/`
2. **Composants** : Ajouter dans `features/[feature]/components/`
3. **Server Actions** : Ajouter dans `features/[feature]/actions/`
4. **Types** : Définir dans `features/[feature]/types.ts`
5. **Composants réutilisables** : Ajouter dans `components/ui/`
