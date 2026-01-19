// Helpers pour récupérer la session NextAuth (v5)

import { auth } from '@/lib/auth/config'

/**
 * Récupère la session serveur
 */
export async function getSession() {
  const session = await auth()
  return session
}

/**
 * Récupère l'utilisateur actuel depuis la session
 */
export async function getCurrentUser() {
  const session = await getSession()
  return session?.user || null
}

/**
 * Vérifie si l'utilisateur est authentifié
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = await getSession()
  return !!session?.user
}

/**
 * Vérifie si l'utilisateur a un rôle spécifique
 */
export async function hasRole(roleId: number): Promise<boolean> {
  const user = await getCurrentUser()
  return user?.roleId === roleId
}

/**
 * Vérifie si l'utilisateur est admin
 */
export async function isAdmin(): Promise<boolean> {
  return await hasRole(1)
}

/**
 * Vérifie si l'utilisateur est instructeur
 */
export async function isInstructor(): Promise<boolean> {
  const user = await getCurrentUser()
  return user?.isInstructor === true
}
