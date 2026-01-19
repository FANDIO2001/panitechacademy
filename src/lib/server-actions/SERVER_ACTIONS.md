# Architecture des Server Actions

Ce document explique l'architecture et les conventions des Server Actions dans ce projet Next.js.

## 📋 Vue d'ensemble

Les Server Actions sont des fonctions asynchrones qui s'exécutent côté serveur dans Next.js. Elles remplacent les contrôleurs PHP de l'ancienne application CodeIgniter.

## 🏗️ Structure

### Organisation par fonctionnalités

```
src/features/
├── auth/
│   └── actions/
│       ├── login.ts
│       ├── signup.ts
│       ├── logout.ts
│       └── verify-email.ts
├── courses/
│   └── actions/
│       ├── get-courses.ts
│       ├── get-course.ts
│       ├── create-course.ts
│       └── enroll.ts
└── ...
```

### Convention de nommage

- **Fichiers** : `kebab-case.ts` (ex: `login.ts`, `create-course.ts`)
- **Fonctions** : `camelCaseAction` (ex: `loginAction`, `createCourseAction`)
- **Types** : `PascalCase` (ex: `LoginAction`, `CreateCourseAction`)

## 🔧 Helpers et Utilitaires

### Helpers disponibles (`src/lib/server-actions/helpers.ts`)

#### Validation
```typescript
validateWithZod(schema, data)
```
Valide les données avec un schéma Zod et retourne un résultat formaté.

#### Réponses
```typescript
successResult(data, message?)
errorResult(error, errors?)
```
Crée des réponses standardisées pour les Server Actions.

#### Gestion d'erreurs
```typescript
handleServerAction(async () => {
  // Votre code
})
```
Wrapper qui capture automatiquement les erreurs et retourne un `ServerActionResult`.

#### Authentification
```typescript
requireAuth() // Retourne { userId, user }
requireRole(role) // Vérifie le rôle
requireOwnership(resourceUserId) // Vérifie la propriété
requireInstructorOrAdmin() // Vérifie instructeur ou admin
```

#### Utilitaires
```typescript
sanitizeString(input)
sanitizeHtml(html)
formatUnixDate(timestamp)
toUnixTimestamp(date)
```

## 📝 Structure d'une Server Action

### Template de base

```typescript
'use server'

import { db } from '@/lib/db/connection'
import { 
  handleServerAction, 
  validateWithZod, 
  requireAuth,
  successResult,
  errorResult 
} from '@/lib/server-actions'
import { someSchema, type SomeFormData } from '@/types/forms'
import { ServerActionResult } from '@/types/api'

export async function someAction(
  data: SomeFormData
): Promise<ServerActionResult<{ result: any }>> {
  return handleServerAction(async () => {
    // 1. Validation
    const validation = validateWithZod(someSchema, data)
    if (!validation.success) {
      return errorResult(validation.error, validation.errors)
    }

    // 2. Vérification d'authentification (si nécessaire)
    const { userId } = await requireAuth()

    // 3. Vérification de permissions (si nécessaire)
    // await requireRole('admin')
    // await requireOwnership(resourceUserId)

    // 4. Logique métier
    const result = await db.someModel.create({
      data: {
        // ...
      },
    })

    // 5. Retourner le résultat
    return successResult({ result }, 'Opération réussie')
  })
}
```

## 🔒 Sécurité

### Validation des entrées

Toujours valider les données d'entrée avec Zod :

```typescript
const validation = validateWithZod(schema, data)
if (!validation.success) {
  return errorResult(validation.error, validation.errors)
}
```

### Authentification

Vérifier l'authentification avant les opérations sensibles :

```typescript
const { userId } = await requireAuth()
```

### Permissions

Vérifier les permissions selon le contexte :

```typescript
// Rôle spécifique
await requireRole('admin')

// Propriétaire de la ressource
await requireOwnership(resourceUserId)

// Instructeur ou admin
await requireInstructorOrAdmin()
```

### Sanitization

Sanitizer les données utilisateur :

```typescript
import { sanitizeString, sanitizeHtml } from '@/lib/server-actions'

const cleanTitle = sanitizeString(title)
const cleanDescription = sanitizeHtml(description)
```

## 📤 Types de retour

Toutes les Server Actions retournent un `ServerActionResult<T>` :

```typescript
type ServerActionResult<T> = 
  | { success: true; data: T; message?: string }
  | { success: false; error: string; errors?: Record<string, string[]> }
```

### Exemple d'utilisation côté client

```typescript
'use client'

import { loginAction } from '@/features/auth/actions/login'

async function handleLogin(formData: FormData) {
  const result = await loginAction({
    email: formData.get('email'),
    password: formData.get('password'),
  })

  if (result.success) {
    // Rediriger vers le dashboard
    router.push(result.data.redirectUrl)
  } else {
    // Afficher l'erreur
    setError(result.error)
  }
}
```

## 🎯 Bonnes Pratiques

### 1. Toujours utiliser `handleServerAction`

```typescript
// ✅ Bon
return handleServerAction(async () => {
  // Code
})

// ❌ Mauvais
try {
  // Code
} catch (error) {
  // Gestion d'erreur manuelle
}
```

### 2. Valider avec Zod

```typescript
// ✅ Bon
const validation = validateWithZod(schema, data)
if (!validation.success) {
  return errorResult(validation.error, validation.errors)
}

// ❌ Mauvais
if (!data.email) {
  return errorResult('Email requis')
}
```

### 3. Vérifier les permissions

```typescript
// ✅ Bon
await requireAuth()
await requireOwnership(resourceUserId)

// ❌ Mauvais
// Pas de vérification
```

### 4. Messages d'erreur clairs

```typescript
// ✅ Bon
return errorResult('Cours non trouvé')

// ❌ Mauvais
return errorResult('Erreur')
```

### 5. Logging des erreurs

Les erreurs sont automatiquement loggées par `handleServerAction`. Pour un logging personnalisé :

```typescript
console.error('Erreur spécifique:', error)
```

## 🔄 Migration depuis CodeIgniter

### Ancien code PHP

```php
public function login() {
    $email = $this->input->post('email');
    $password = $this->input->post('password');
    
    $user = $this->user_model->get_user_by_email($email);
    
    if ($user && password_verify($password, $user->password)) {
        $this->session->set_userdata('user_id', $user->id);
        redirect('dashboard');
    } else {
        $this->session->set_flashdata('error', 'Identifiants invalides');
        redirect('login');
    }
}
```

### Nouveau code Server Action

```typescript
'use server'

export async function loginAction(credentials: LoginFormData) {
  return handleServerAction(async () => {
    const validation = validateWithZod(loginSchema, credentials)
    if (!validation.success) {
      return errorResult(validation.error, validation.errors)
    }

    const user = await db.user.findUnique({
      where: { email: validation.data.email },
    })

    if (!user || !await bcrypt.compare(validation.data.password, user.password)) {
      return errorResult('Identifiants invalides')
    }

    // Gestion de session avec NextAuth
    // await signIn('credentials', { ... })

    return successResult({ redirectUrl: '/dashboard' })
  })
}
```

## 📚 Ressources

- [Next.js Server Actions Documentation](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [Zod Documentation](https://zod.dev/)
- [Prisma Documentation](https://www.prisma.io/docs)
