# Guide TypeScript - Configuration et Types

Ce document explique la configuration TypeScript et l'utilisation des types dans le projet.

## 📋 Configuration TypeScript

### `tsconfig.json`

Le fichier `tsconfig.json` est configuré avec :
- **strict mode** : Activation de toutes les vérifications strictes
- **ES2020 target** : Utilisation des fonctionnalités ES2020
- **Path aliases** : Alias pour les imports (`@/`, `@/features/`, etc.)
- **Incremental compilation** : Compilation incrémentale pour de meilleures performances

### Options Strictes Activées

- `strict: true` - Active toutes les vérifications strictes
- `noUnusedLocals: true` - Signale les variables locales non utilisées
- `noUnusedParameters: true` - Signale les paramètres non utilisés
- `noFallthroughCasesInSwitch: true` - Empêche les fallthrough dans les switch

## 📁 Structure des Types

### `src/types/database.ts`
Contient tous les types pour les modèles de base de données :
- `User`, `Course`, `Lesson`, `Section`
- `Quiz`, `QuizQuestion`, `QuizResult`
- `Payment`, `PurchaseHistory`, `Enrollment`
- `Blog`, `BlogCategory`, `BlogComment`
- `Notification`, `Assignment`, `Certificate`
- Et tous les autres modèles

### `src/types/forms.ts`
Contient :
- **Schémas Zod** pour la validation des formulaires
- **Types inférés** depuis les schémas Zod
- Schémas pour : Login, Signup, Course, Lesson, Quiz, Profile, Payment, etc.

### `src/types/api.ts`
Contient :
- Types pour les réponses API (`ApiResponse<T>`)
- Types pour les réponses paginées
- Types spécifiques par fonctionnalité (LoginResponse, CourseDetailResponse, etc.)
- Types pour les filtres et recherches
- Types pour les webhooks

### `src/types/server-actions.ts`
Contient :
- Types pour toutes les Server Actions
- Types de retour standardisés (`ServerActionResult<T>`)
- Types pour chaque action (CreateCourseAction, UpdateProfileAction, etc.)

### `src/types/index.ts`
Point d'entrée centralisé pour exporter tous les types.

## 🎯 Utilisation des Types

### Dans les Composants

```typescript
import type { User, Course } from '@/types/database'
import type { LoginFormData } from '@/types/forms'

export function UserProfile({ user }: { user: User }) {
  // ...
}
```

### Dans les Server Actions

```typescript
'use server'

import type { ServerActionResult } from '@/types/api'
import type { CourseFormData } from '@/types/forms'
import { courseSchema } from '@/types/forms'

export async function createCourse(
  data: CourseFormData
): Promise<ServerActionResult<{ courseId: number }>> {
  const validated = courseSchema.parse(data)
  // ...
  return { success: true, data: { courseId: 1 } }
}
```

### Dans les Formulaires avec React Hook Form

```typescript
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginFormData } from '@/types/forms'

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    // ...
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* ... */}
    </form>
  )
}
```

## 🔄 Migration depuis Prisma

Une fois le schéma Prisma créé, les types de base de données seront générés automatiquement. Les types dans `database.ts` seront alors remplacés par :

```typescript
export type { User, Course, Lesson, Payment } from '@prisma/client'
```

## ✅ Bonnes Pratiques

1. **Toujours typer les props** des composants
2. **Utiliser les schémas Zod** pour la validation
3. **Typer les Server Actions** avec `ServerActionResult<T>`
4. **Utiliser `type` au lieu de `interface`** pour les unions et intersections
5. **Exporter les types** depuis `index.ts` pour faciliter les imports

## 🚨 Erreurs Communes

### Erreur : "Cannot find module '@/types'"
**Solution** : Vérifier que le path alias est correctement configuré dans `tsconfig.json`

### Erreur : "Type 'X' is not assignable to type 'Y'"
**Solution** : Vérifier que les types correspondent, utiliser `as` uniquement si nécessaire

### Erreur : "Property 'X' does not exist on type 'Y'"
**Solution** : Vérifier que le type est correctement importé et défini
