'use server'

import { db, stringifyJsonField } from '@/lib/db/connection'
import { validateWithZod, handleServerAction, errorResult, successResult } from '@/lib/server-actions'
import { signupSchema, type SignupFormData } from '@/types/forms'
import { ServerActionResult } from '@/types/api'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'

/**
 * Server Action pour l'inscription
 */
export async function signupAction(
  data: SignupFormData
): Promise<ServerActionResult<{ userId: number; email: string }>> {
  return handleServerAction(async () => {
    // Validation
    const validation = validateWithZod(signupSchema, data)
    if (!validation.success) {
      return errorResult(validation.error, validation.errors)
    }

    const { email, password, firstName, lastName, mobile } = validation.data

    // Vérifier si l'email existe déjà
    const existingUser = await db.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return errorResult('Cet email est déjà utilisé')
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 12)

    // Générer un code de vérification
    const verificationCode = crypto.randomBytes(32).toString('hex')

    // Créer l'utilisateur
    const user = await db.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
        mobile: mobile || null,
        roleId: 2, // Rôle par défaut: User
        dateAdded: Math.floor(Date.now() / 1000),
        lastModified: Math.floor(Date.now() / 1000),
        status: 1, // Actif
        isInstructor: 0,
        verified: '0', // Non vérifié par défaut
        verificationCode,
        skills: '',
        paymentKeys: stringifyJsonField([]),
        sessions: '',
        wishlist: null,
      },
    })

    // TODO: Envoyer un email de vérification
    // await sendVerificationEmail(email, verificationCode)

    return successResult(
      {
        userId: user.id,
        email: user.email || '',
      },
      'Inscription réussie. Veuillez vérifier votre email.'
    )
  })
}
