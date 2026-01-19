# Guide d'Utilisation de l'API Client

Ce document explique comment utiliser le client Axios configuré dans le projet.

## 📋 Vue d'ensemble

Le projet utilise **Axios** comme client HTTP pour les appels API externes. Pour les appels internes, utilisez les **Server Actions** de Next.js.

## 🏗️ Structure

```
src/lib/api/
├── client.ts      # Configuration Axios avec intercepteurs
└── index.ts       # Exports centralisés
```

## 🔧 Utilisation

### Import du client

```typescript
import { api, apiClient } from '@/lib/api'
```

### Méthodes disponibles

#### GET
```typescript
import { api } from '@/lib/api'

// Simple GET
const data = await api.get('/courses')

// GET avec paramètres
const course = await api.get('/courses/1')

// GET avec configuration
const courses = await api.get('/courses', {
  params: { category: 'security', page: 1 },
  headers: { 'Custom-Header': 'value' },
})
```

#### POST
```typescript
import { api } from '@/lib/api'

const newCourse = await api.post('/courses', {
  title: 'Nouveau cours',
  description: 'Description...',
})
```

#### PUT
```typescript
import { api } from '@/lib/api'

const updated = await api.put('/courses/1', {
  title: 'Titre mis à jour',
})
```

#### PATCH
```typescript
import { api } from '@/lib/api'

const patched = await api.patch('/courses/1', {
  status: 'published',
})
```

#### DELETE
```typescript
import { api } from '@/lib/api'

await api.delete('/courses/1')
```

## 🎣 Hooks React Query

Pour une meilleure gestion du cache et des états de chargement, utilisez les hooks personnalisés avec React Query :

### useApiQuery (GET)

```typescript
'use client'

import { useApiQuery } from '@/hooks/use-api'

function CoursesList() {
  const { data, isLoading, error } = useApiQuery(
    ['courses'], // Query key
    '/courses',  // URL
    { params: { page: 1 } }, // Config Axios
    { staleTime: 5 * 60 * 1000 } // Options React Query
  )

  if (isLoading) return <div>Chargement...</div>
  if (error) return <div>Erreur: {error.message}</div>

  return (
    <div>
      {data?.courses?.map(course => (
        <div key={course.id}>{course.title}</div>
      ))}
    </div>
  )
}
```

### useApiPost (POST)

```typescript
'use client'

import { useApiPost } from '@/hooks/use-api'
import { useQueryClient } from '@tanstack/react-query'

function CreateCourseForm() {
  const queryClient = useQueryClient()
  
  const mutation = useApiPost('/courses', {
    onSuccess: () => {
      // Invalider le cache pour rafraîchir la liste
      queryClient.invalidateQueries({ queryKey: ['courses'] })
    },
  })

  const handleSubmit = async (data: FormData) => {
    mutation.mutate({
      title: data.get('title'),
      description: data.get('description'),
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* ... */}
      <button disabled={mutation.isPending}>
        {mutation.isPending ? 'Création...' : 'Créer'}
      </button>
    </form>
  )
}
```

### useApiPut, useApiPatch, useApiDelete

```typescript
import { useApiPut, useApiPatch, useApiDelete } from '@/hooks/use-api'

// PUT
const updateMutation = useApiPut('/courses/1', {
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['courses'] })
  },
})

// PATCH
const patchMutation = useApiPatch('/courses/1')

// DELETE
const deleteMutation = useApiDelete('/courses/1', {
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['courses'] })
  },
})
```

## 🔒 Authentification

Le client Axios est configuré pour ajouter automatiquement le token d'authentification aux requêtes. Pour l'instant, cela nécessite une configuration avec NextAuth :

```typescript
// Dans client.ts, l'intercepteur ajoutera automatiquement :
// Authorization: Bearer <token>
```

## ⚠️ Gestion des Erreurs

Les erreurs sont automatiquement formatées par les intercepteurs :

```typescript
try {
  const data = await api.get('/courses')
} catch (error: any) {
  console.error(error.message) // Message d'erreur
  console.error(error.errors)  // Erreurs de validation (si disponibles)
  console.error(error.status)   // Code HTTP
}
```

### Types d'erreurs

- **401** : Non authentifié - Redirection automatique vers `/login`
- **403** : Accès refusé
- **404** : Ressource non trouvée
- **500+** : Erreur serveur

## 🌐 Configuration

### Variables d'environnement

```env
NEXT_PUBLIC_API_URL=https://api.example.com
```

Si non défini, l'URL par défaut est `/api` (routes API Next.js).

### Timeout

Le timeout par défaut est de **30 secondes**. Pour le modifier :

```typescript
import { createApiClient } from '@/lib/api'

const customClient = createApiClient()
customClient.defaults.timeout = 60000 // 60 secondes
```

## 📝 Exemples Complets

### Exemple 1 : Liste de cours avec pagination

```typescript
'use client'

import { useApiQuery } from '@/hooks/use-api'
import { useState } from 'react'

function CoursesPage() {
  const [page, setPage] = useState(1)
  
  const { data, isLoading, error } = useApiQuery(
    ['courses', page],
    '/courses',
    { params: { page, limit: 12 } }
  )

  if (isLoading) return <div>Chargement...</div>
  if (error) return <div>Erreur: {error.message}</div>

  return (
    <div>
      <h1>Cours ({data?.total})</h1>
      {data?.courses?.map(course => (
        <div key={course.id}>{course.title}</div>
      ))}
      <button onClick={() => setPage(page + 1)}>Suivant</button>
    </div>
  )
}
```

### Exemple 2 : Upload de fichier

```typescript
'use client'

import { apiClient } from '@/lib/api'
import { useState } from 'react'

function UploadForm() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await apiClient.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      console.log('Upload réussi:', response.data)
    } catch (error: any) {
      console.error('Erreur upload:', error.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />
      <button onClick={handleUpload} disabled={uploading}>
        {uploading ? 'Upload...' : 'Uploader'}
      </button>
    </div>
  )
}
```

## 🎯 Quand utiliser Axios vs Server Actions

### Utilisez Axios pour :
- ✅ Appels API externes (webhooks, intégrations tierces)
- ✅ Appels vers des services externes
- ✅ Quand vous avez besoin de React Query pour le cache
- ✅ Upload de fichiers vers des services externes

### Utilisez Server Actions pour :
- ✅ Opérations sur la base de données
- ✅ Logique métier interne
- ✅ Authentification et sessions
- ✅ Génération de contenu côté serveur

## 📚 Ressources

- [Axios Documentation](https://axios-http.com/)
- [React Query Documentation](https://tanstack.com/query/latest)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
