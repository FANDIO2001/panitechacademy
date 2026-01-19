# Approche Hybride avec Server Actions

Ce document explique comment la structure du projet respecte l'approche hybride avec Server Actions de Next.js.

## ✅ Oui, la structure respecte l'approche hybride

La structure actuelle implémente correctement l'approche hybride en combinant :
- **Server Actions** pour la logique métier et les opérations serveur
- **Server Components** pour le rendu initial (par défaut dans Next.js App Router)
- **Client Components** uniquement quand nécessaire (interactivité, hooks)
- **Axios** pour les appels API externes uniquement

## 🏗️ Architecture Hybride

### 1. Server Actions (Logique Métier)

**Localisation** : `src/features/*/actions/`

Toutes les opérations serveur utilisent des Server Actions avec `'use server'` :

```typescript
// ✅ CORRECT - Server Action
'use server'

export async function loginAction(credentials: LoginFormData) {
  // Logique serveur : base de données, validation, etc.
  return handleServerAction(async () => {
    const user = await db.user.findUnique({ where: { email } })
    // ...
  })
}
```

**Utilisation** : Appelées directement depuis les composants client ou serveur

```typescript
// Depuis un composant client
'use client'
import { loginAction } from '@/features/auth/actions/login'

const result = await loginAction({ email, password })
```

### 2. Server Components (Rendu Initial)

**Localisation** : `src/app/**/*.tsx` (par défaut, tous les composants sont Server Components)

Les pages Next.js sont des Server Components par défaut :

```typescript
// ✅ Server Component (par défaut)
export default async function CoursesPage() {
  // Peut appeler directement les Server Actions
  const courses = await getCoursesAction()
  
  return <div>{/* Rendu serveur */}</div>
}
```

### 3. Client Components (Interactivité)

**Localisation** : `src/features/*/components/` avec `'use client'`

Utilisés uniquement pour :
- Interactivité (clics, formulaires)
- Hooks React (useState, useEffect)
- Événements utilisateur

```typescript
// ✅ Client Component (nécessaire pour l'interactivité)
'use client'

import { loginAction } from '@/features/auth/actions/login'

export function LoginForm() {
  const [error, setError] = useState('')
  
  async function handleSubmit(formData: FormData) {
    const result = await loginAction({
      email: formData.get('email'),
      password: formData.get('password'),
    })
    
    if (!result.success) {
      setError(result.error)
    }
  }
  
  return <form action={handleSubmit}>...</form>
}
```

### 4. Axios (API Externes)

**Localisation** : `src/lib/api/`

Utilisé **uniquement** pour :
- Appels API externes (webhooks, services tiers)
- Intégrations avec des APIs externes
- Quand React Query est nécessaire pour le cache

```typescript
// ✅ Utilisation d'Axios pour API externe
import { api } from '@/lib/api'

// Appel vers un service externe
const externalData = await api.get('https://external-api.com/data')
```

## 📊 Comparaison : Server Actions vs Axios

| Critère | Server Actions | Axios |
|---------|---------------|-------|
| **Base de données** | ✅ Oui (direct avec Prisma) | ❌ Non |
| **Logique métier** | ✅ Oui | ❌ Non |
| **Authentification** | ✅ Oui (NextAuth) | ⚠️ Possible mais pas recommandé |
| **API externes** | ⚠️ Possible mais limité | ✅ Oui |
| **Cache** | ⚠️ Pas de cache intégré | ✅ Avec React Query |
| **Type safety** | ✅ TypeScript complet | ✅ TypeScript complet |
| **Sécurité** | ✅ Exécution serveur | ⚠️ Nécessite validation |

## 🎯 Quand utiliser quoi ?

### Utilisez Server Actions pour :

✅ **Opérations sur la base de données**
```typescript
// ✅ CORRECT
'use server'
export async function createCourseAction(data: CourseFormData) {
  return await db.course.create({ data })
}
```

✅ **Authentification et sessions**
```typescript
// ✅ CORRECT
'use server'
export async function loginAction(credentials: LoginFormData) {
  const user = await db.user.findUnique({ where: { email } })
  // Gestion de session avec NextAuth
}
```

✅ **Validation et logique métier**
```typescript
// ✅ CORRECT
'use server'
export async function enrollCourseAction(courseId: number) {
  // Validation
  // Vérification des permissions
  // Logique métier
  // Opération base de données
}
```

✅ **Génération de contenu serveur**
```typescript
// ✅ CORRECT
'use server'
export async function generateCertificateAction(enrollmentId: number) {
  // Génération PDF côté serveur
  // Upload vers S3
}
```

### Utilisez Axios pour :

✅ **Appels API externes**
```typescript
// ✅ CORRECT
import { api } from '@/lib/api'

// Webhook externe
await api.post('https://webhook.example.com/event', data)

// Service externe
const response = await api.get('https://api.external-service.com/data')
```

✅ **Quand React Query est nécessaire**
```typescript
// ✅ CORRECT
'use client'
import { useApiQuery } from '@/hooks/use-api'

// Cache automatique avec React Query
const { data } = useApiQuery(['external-data'], '/external-api/data')
```

## 🔄 Flux de Données Hybride

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT COMPONENT                      │
│  (Interactivité, Formulaires, Hooks)                     │
└────────────────────┬──────────────────────────────────────┘
                     │
                     │ Appelle
                     ▼
┌─────────────────────────────────────────────────────────┐
│                    SERVER ACTION                        │
│  ('use server' - Exécution serveur)                      │
│  - Validation Zod                                        │
│  - Authentification                                      │
│  - Logique métier                                        │
│  - Base de données (Prisma)                             │
└────────────────────┬──────────────────────────────────────┘
                     │
                     │ Retourne
                     ▼
┌─────────────────────────────────────────────────────────┐
│              SERVER COMPONENT                            │
│  (Rendu initial, Fetching données)                       │
│  - Peut appeler Server Actions directement               │
│  - Rendu HTML côté serveur                              │
└─────────────────────────────────────────────────────────┘
```

## ✅ Vérification de la Structure

### ✅ Server Actions correctement implémentées

- [x] Toutes les actions ont `'use server'`
- [x] Organisation par fonctionnalités (`features/*/actions/`)
- [x] Validation avec Zod
- [x] Gestion d'erreurs centralisée
- [x] Types TypeScript stricts
- [x] Helpers réutilisables

### ✅ Séparation Client/Serveur

- [x] Server Components par défaut (App Router)
- [x] Client Components uniquement avec `'use client'`
- [x] Server Actions appelables depuis les deux

### ✅ Axios pour cas spécifiques

- [x] Configuration avec intercepteurs
- [x] Intégration React Query
- [x] Utilisation uniquement pour API externes

## 📝 Exemple Complet : Formulaire de Connexion

### 1. Server Action (Logique Serveur)

```typescript
// src/features/auth/actions/login.ts
'use server'

export async function loginAction(credentials: LoginFormData) {
  return handleServerAction(async () => {
    // Validation
    const validation = validateWithZod(loginSchema, credentials)
    if (!validation.success) {
      return errorResult(validation.error, validation.errors)
    }

    // Base de données
    const user = await db.user.findUnique({ where: { email } })
    
    // Logique métier
    if (!user || !await bcrypt.compare(password, user.password)) {
      return errorResult('Identifiants invalides')
    }

    return successResult({ redirectUrl: '/dashboard' })
  })
}
```

### 2. Client Component (UI Interactive)

```typescript
// src/features/auth/components/login-form.tsx
'use client'

import { loginAction } from '@/features/auth/actions/login'
import { useState } from 'react'

export function LoginForm() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const result = await loginAction({
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    })

    if (result.success) {
      window.location.href = result.data.redirectUrl
    } else {
      setError(result.error)
    }
    
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" type="email" required />
      <input name="password" type="password" required />
      {error && <div className="error">{error}</div>}
      <button type="submit" disabled={loading}>
        {loading ? 'Connexion...' : 'Se connecter'}
      </button>
    </form>
  )
}
```

### 3. Server Component (Page)

```typescript
// src/app/login/page.tsx
import { LoginForm } from '@/features/auth/components/login-form'

export default function LoginPage() {
  // Server Component - peut faire du fetching initial
  return (
    <div>
      <h1>Connexion</h1>
      <LoginForm />
    </div>
  )
}
```

## 🎯 Résumé

### ✅ La structure respecte l'approche hybride car :

1. **Server Actions** pour toute la logique serveur (BDD, validation, métier)
2. **Server Components** par défaut pour le rendu initial
3. **Client Components** uniquement pour l'interactivité
4. **Axios** uniquement pour les API externes
5. **Séparation claire** des responsabilités
6. **Type safety** avec TypeScript
7. **Sécurité** : logique serveur protégée

### ⚠️ Points d'attention :

- Ne pas utiliser Axios pour les opérations internes (utiliser Server Actions)
- Ne pas créer de Client Components inutiles (préférer Server Components)
- Toujours valider avec Zod dans les Server Actions
- Utiliser `'use server'` pour toutes les Server Actions
- Utiliser `'use client'` uniquement quand nécessaire

## 📚 Ressources

- [Next.js Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [Next.js Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [React Server Components](https://react.dev/reference/rsc/server-components)
