'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, errorResult, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'
import crypto from 'crypto'
import { z } from 'zod'

const forgotPasswordSchema = z.object({
  email: z.string().email('Email invalide'),
})

/**
 * Server Action pour demander la réinitialisation du mot de passe
 */
export async function forgotPasswordAction(
  email: string
): Promise<ServerActionResult<{ sent: boolean }>> {
  return handleServerAction(async () => {
    // Validation
    const validation = forgotPasswordSchema.safeParse({ email })
    if (!validation.success) {
      return errorResult('Email invalide')
    }

    // Rechercher l'utilisateur
    const user = await db.user.findUnique({
      where: { email: validation.data.email },
    })

    if (!user) {
      // Ne pas révéler si l'email existe ou non (sécurité)
      return successResult({ sent: true }, 'Si cet email existe, un lien de réinitialisation a été envoyé.')
    }

    // Générer un token de réinitialisation
    const resetToken = crypto.randomBytes(32).toString('hex')
    const resetTokenExpiry = Math.floor(Date.now() / 1000) + 3600 // 1 heure

    // TODO: Stocker le token dans la base de données
    // Pour l'instant, on peut utiliser le champ verificationCode temporairement
    await db.user.update({
      where: { id: user.id },
      data: {
        verificationCode: resetToken,
        lastModified: Math.floor(Date.now() / 1000),
      },
    })

    // TODO: Envoyer l'email de réinitialisation
    // await sendPasswordResetEmail(email, resetToken)

    return successResult(
      { sent: true },
      'Si cet email existe, un lien de réinitialisation a été envoyé.'
    )
  })
}

/**
 * Server Action pour réinitialiser le mot de passe
 */
export async function resetPasswordAction(
  token: string,
  newPassword: string
): Promise<ServerActionResult<{ reset: boolean }>> {
  return handleServerAction(async () => {
    if (!token || !newPassword) {
      return errorResult('Token et nouveau mot de passe requis')
    }

    if (newPassword.length < 8) {
      return errorResult('Le mot de passe doit contenir au moins 8 caractères')
    }

    // Rechercher l'utilisateur par token
    const user = await db.user.findFirst({
      where: {
        verificationCode: token,
      },
    })

    if (!user) {
      return errorResult('Token invalide ou expiré')
    }

    // Hasher le nouveau mot de passe
    const bcrypt = await import('bcryptjs')
    const hashedPassword = await bcrypt.default.hash(newPassword, 12)

    // Mettre à jour le mot de passe
    await db.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        verificationCode: null, // Supprimer le token
        lastModified: Math.floor(Date.now() / 1000),
      },
    })

    return successResult({ reset: true }, 'Mot de passe réinitialisé avec succès')
  })
}
