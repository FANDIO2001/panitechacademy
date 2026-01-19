'use server'

import { db, parseJsonField } from '@/lib/db/connection'
import { validateWithZod, handleServerAction, errorResult, successResult } from '@/lib/server-actions'
import { loginSchema, type LoginFormData } from '@/types/forms'
import { ServerActionResult } from '@/types/api'
import bcrypt from 'bcryptjs'

/**
 * Server Action pour la connexion
 */
export async function loginAction(
  credentials: LoginFormData
): Promise<ServerActionResult<{ userId: number; email: string; redirectUrl: string }>> {
  return handleServerAction(async () => {
    // Validation
    const validation = validateWithZod(loginSchema, credentials)
    if (!validation.success) {
      return errorResult(validation.error, validation.errors)
    }

    const { email, password } = validation.data

    // Recherche de l'utilisateur
    const user = await db.user.findUnique({
      where: { email },
      include: { role: true },
    })

    if (!user) {
      return errorResult('Email ou mot de passe incorrect')
    }

    // Vérification du mot de passe
    if (!user.password) {
      return errorResult('Compte OAuth - utilisez la connexion sociale')
    }

    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return errorResult('Email ou mot de passe incorrect')
    }

    // Vérification du statut
    if (user.status !== 1) {
      return errorResult('Votre compte est désactivé. Contactez l\'administrateur.')
    }

    // Vérification de la vérification email
    if (user.verified !== '1') {
      return errorResult('Veuillez vérifier votre email avant de vous connecter')
    }

    // Déterminer l'URL de redirection selon le rôle
    let redirectUrl = '/dashboard/student'
    
    if (user.isInstructor === 1) {
      redirectUrl = '/dashboard/instructor'
    } else if (user.roleId === 1) {
      redirectUrl = '/dashboard/admin'
    }

    // La session sera créée par NextAuth via le provider Credentials
    // On retourne juste les informations pour la redirection
    
    return successResult({
      userId: user.id,
      email: user.email || '',
      redirectUrl,
    }, 'Connexion réussie')
  })
}
