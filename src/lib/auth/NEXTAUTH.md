# Configuration NextAuth - Phase 5

## ✅ Configuration Complète

### 1. Providers Configurés

- ✅ **Credentials** : Email/Password avec validation bcrypt
- ✅ **Google OAuth** : Connexion avec Google
- ✅ **Facebook OAuth** : Connexion avec Facebook

### 2. Intégration avec Prisma

- ✅ Recherche d'utilisateur dans la base de données
- ✅ Création automatique d'utilisateurs OAuth
- ✅ Mise à jour des informations OAuth
- ✅ Vérification du statut et de la vérification email

### 3. Callbacks Personnalisés

- ✅ **signIn** : Gestion des utilisateurs OAuth
- ✅ **jwt** : Ajout des informations de rôle dans le token
- ✅ **session** : Ajout des informations utilisateur dans la session

### 4. Pages Créées

- ✅ `/login` - Page de connexion (design original)
- ✅ `/signup` - Page d'inscription (design original)
- ✅ `/verify-email` - Page de vérification email

### 5. Middleware de Protection

- ✅ Protection des routes `/dashboard/*`
- ✅ Protection des routes `/admin/*`
- ✅ Protection des routes `/instructor/*`
- ✅ Redirection selon les rôles

### 6. Helpers Mis à Jour

- ✅ `requireAuth()` utilise maintenant NextAuth
- ✅ `requireRole()` vérifie les rôles
- ✅ `requireInstructorOrAdmin()` vérifie les permissions

## 🔧 Variables d'Environnement Requises

```env
# NextAuth
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# OAuth Providers
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

FACEBOOK_CLIENT_ID=your-facebook-app-id
FACEBOOK_CLIENT_SECRET=your-facebook-app-secret

# Optionnel
NEXT_PUBLIC_FACEBOOK_APP_ID=your-facebook-app-id
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your-recaptcha-site-key
NEXT_PUBLIC_ALLOW_INSTRUCTOR=true
```

## 📝 Utilisation

### Côté Client

```typescript
'use client'

import { signIn, signOut, useSession } from 'next-auth/react'
import { useAuth } from '@/hooks/use-auth'

function MyComponent() {
  const { user, isAuthenticated, isAdmin } = useAuth()
  
  // Connexion
  await signIn('credentials', { email, password })
  
  // Connexion OAuth
  await signIn('google')
  
  // Déconnexion
  await signOut()
}
```

### Côté Serveur (Server Actions)

```typescript
'use server'

import { requireAuth } from '@/lib/server-actions'

export async function myAction() {
  const { userId, user } = await requireAuth()
  // Utiliser userId et user
}
```

## 🎨 Design Original Respecté

- ✅ Bootstrap pour le layout
- ✅ Font Awesome pour les icônes
- ✅ Deux colonnes (image + formulaire)
- ✅ Boutons OAuth (Google, Facebook)
- ✅ Styles personnalisés PaniTech
- ✅ Couleur de thème : #8f31be

## ⚠️ Notes Importantes

1. **Images** : L'image `login-background-image.jpeg` doit être dans `/public/uploads/system/`
2. **Logo Google** : Le logo Google doit être dans `/public/assets/image/google_logo.svg`
3. **reCAPTCHA** : À implémenter si nécessaire
4. **SMS Consent** : Le consentement SMS est inclus dans le formulaire d'inscription

## 🔄 Prochaines Étapes

1. Tester l'authentification complète
2. Implémenter reCAPTCHA si nécessaire
3. Ajouter les animations CSS du projet original
4. Créer les pages de dashboard selon les rôles
