'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, requireAuth, errorResult, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour mettre à jour le profil de l'étudiant
 */
export async function updateProfileAction(
  data: {
    firstName: string
    lastName: string
    email: string
    phone?: string
    biography?: string
  }
): Promise<ServerActionResult<{ updated: boolean }>> {
  return handleServerAction(async () => {
    const { userId } = await requireAuth()

    // Vérifier si l'email est déjà utilisé par un autre utilisateur
    if (data.email) {
      const existingUser = await db.user.findFirst({
        where: {
          email: data.email,
          id: { not: userId },
        },
      })

      if (existingUser) {
        return errorResult('Cet email est déjà utilisé')
      }
    }

    // Mettre à jour le profil
    await db.user.update({
      where: { id: userId },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone || null,
        biography: data.biography || null,
        lastModified: Math.floor(Date.now() / 1000),
      },
    })

    return successResult({ updated: true }, 'Profil mis à jour avec succès')
  })
}
