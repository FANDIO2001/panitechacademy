'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, errorResult, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour vérifier l'email
 */
export async function verifyEmailAction(
  code: string
): Promise<ServerActionResult<{ verified: boolean }>> {
  return handleServerAction(async () => {
    if (!code) {
      return errorResult('Code de vérification requis')
    }

    // Rechercher l'utilisateur par code de vérification
    const user = await db.user.findFirst({
      where: {
        verificationCode: code,
      },
    })

    if (!user) {
      return errorResult('Code de vérification invalide')
    }

    // Mettre à jour le statut de vérification
    await db.user.update({
      where: { id: user.id },
      data: {
        verified: '1',
        verificationCode: null,
      },
    })

    return successResult({ verified: true }, 'Email vérifié avec succès')
  })
}
