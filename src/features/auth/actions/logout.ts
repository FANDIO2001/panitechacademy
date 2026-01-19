'use server'

import { handleServerAction, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour la déconnexion
 * Note: La déconnexion réelle sera gérée par NextAuth
 */
export async function logoutAction(): Promise<ServerActionResult> {
  return handleServerAction(async () => {
    // TODO: Implémenter avec NextAuth
    // await signOut()
    
    return successResult(null, 'Déconnexion réussie')
  })
}
