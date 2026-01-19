'use server'

import { db } from '@/lib/db/connection'
import { validateWithZod, handleServerAction, requireAuth, errorResult, successResult } from '@/lib/server-actions'
import { changePasswordSchema, type ChangePasswordFormData } from '@/types/forms'
import { ServerActionResult } from '@/types/api'
import bcrypt from 'bcryptjs'

/**
 * Server Action pour changer le mot de passe
 */
export async function changePasswordAction(
  data: ChangePasswordFormData
): Promise<ServerActionResult<{ changed: boolean }>> {
  return handleServerAction(async () => {
    // Vérifier l'authentification
    const { userId } = await requireAuth()

    // Validation
    const validation = validateWithZod(changePasswordSchema, data)
    if (!validation.success) {
      return errorResult(validation.error, validation.errors)
    }

    const { currentPassword, newPassword } = validation.data

    // Récupérer l'utilisateur
    const user = await db.user.findUnique({
      where: { id: userId },
      select: { password: true },
    })

    if (!user || !user.password) {
      return errorResult('Mot de passe actuel non trouvé')
    }

    // Vérifier le mot de passe actuel
    const isValidPassword = await bcrypt.compare(currentPassword, user.password)
    if (!isValidPassword) {
      return errorResult('Mot de passe actuel incorrect')
    }

    // Hasher le nouveau mot de passe
    const hashedPassword = await bcrypt.hash(newPassword, 12)

    // Mettre à jour le mot de passe
    await db.user.update({
      where: { id: userId },
      data: {
        password: hashedPassword,
        lastModified: Math.floor(Date.now() / 1000),
      },
    })

    return successResult({ changed: true }, 'Mot de passe modifié avec succès')
  })
}
