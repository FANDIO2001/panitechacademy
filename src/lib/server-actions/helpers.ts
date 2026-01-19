// Helpers pour les Server Actions

import { ServerActionResult } from '@/types/api'
import { ZodError, ZodSchema } from 'zod'

/**
 * Wrapper pour valider les données avec Zod
 */
export function validateWithZod<T>(
  schema: ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; error: string; errors: Record<string, string[]> } {
  try {
    const validated = schema.parse(data)
    return { success: true, data: validated }
  } catch (error) {
    if (error instanceof ZodError) {
      const errors: Record<string, string[]> = {}
      error.errors.forEach((err) => {
        const path = err.path.join('.')
        if (!errors[path]) {
          errors[path] = []
        }
        errors[path].push(err.message)
      })
      return {
        success: false,
        error: 'Validation échouée',
        errors,
      }
    }
    return {
      success: false,
      error: 'Erreur de validation inconnue',
      errors: {},
    }
  }
}

/**
 * Crée une réponse de succès
 */
export function successResult<T>(
  data: T,
  message?: string
): ServerActionResult<T> {
  return {
    success: true,
    data,
    message,
  }
}

/**
 * Crée une réponse d'erreur
 */
export function errorResult(
  error: string,
  errors?: Record<string, string[]>
): ServerActionResult {
  return {
    success: false,
    error,
    errors,
  }
}

/**
 * Wrapper pour gérer les erreurs dans les Server Actions
 */
export async function handleServerAction<T>(
  action: () => Promise<T>
): Promise<ServerActionResult<T>> {
  try {
    const data = await action()
    return successResult(data)
  } catch (error) {
    console.error('Server Action Error:', error)
    
    if (error instanceof Error) {
      return errorResult(error.message)
    }
    
    return errorResult('Une erreur inattendue est survenue')
  }
}

/**
 * Vérifie si l'utilisateur est authentifié
 * À utiliser avec NextAuth
 * 
 * @throws Error si l'utilisateur n'est pas authentifié
 */
export async function requireAuth(): Promise<{ userId: number; user: any }> {
  const { getSession } = await import('@/lib/auth/session')
  const session = await getSession()
  
  if (!session || !session.user || !session.user.id) {
    throw new Error('Non authentifié')
  }
  
  return {
    userId: parseInt(session.user.id as string),
    user: session.user,
  }
}

/**
 * Vérifie si l'utilisateur a un rôle spécifique
 */
export async function requireRole(roleId: number): Promise<void> {
  const { user } = await requireAuth()
  if (user.roleId !== roleId) {
    throw new Error('Accès refusé - rôle insuffisant')
  }
}

/**
 * Vérifie si l'utilisateur est propriétaire de la ressource
 */
export async function requireOwnership(
  resourceUserId: number | null | undefined
): Promise<void> {
  const { userId } = await requireAuth()
  if (resourceUserId !== userId) {
    throw new Error('Accès refusé - vous n\'êtes pas propriétaire de cette ressource')
  }
}

/**
 * Vérifie si l'utilisateur est instructeur ou admin
 */
export async function requireInstructorOrAdmin(): Promise<void> {
  const { user } = await requireAuth()
  const isAdmin = user.roleId === 1
  const isInstructor = user.isInstructor === true
  
  if (!isInstructor && !isAdmin) {
    throw new Error('Accès refusé - instructeur ou admin requis')
  }
}

/**
 * Sanitize une chaîne de caractères
 */
export function sanitizeString(input: string): string {
  return input.trim().replace(/[<>]/g, '')
}

/**
 * Sanitize un objet HTML
 */
export function sanitizeHtml(html: string): string {
  // TODO: Utiliser une bibliothèque comme DOMPurify en production
  return html
}

/**
 * Formate une date Unix en ISO string
 */
export function formatUnixDate(timestamp: number | null | undefined): string | null {
  if (!timestamp) return null
  return new Date(timestamp * 1000).toISOString()
}

/**
 * Convertit une date ISO en timestamp Unix
 */
export function toUnixTimestamp(date: Date | string | null | undefined): number | null {
  if (!date) return null
  return Math.floor(new Date(date).getTime() / 1000)
}
