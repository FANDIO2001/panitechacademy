'use server'

import { db, stringifyJsonField, parseJsonField } from '@/lib/db/connection'
import { validateWithZod, handleServerAction, requireAuth, errorResult, successResult } from '@/lib/server-actions'
import { profileSchema, type ProfileFormData } from '@/types/forms'
import { ServerActionResult } from '@/types/api'
import { UserSocialLinks } from '@/types/database'

/**
 * Server Action pour mettre à jour le profil utilisateur
 */
export async function updateProfileAction(
  data: ProfileFormData
): Promise<ServerActionResult<{ updated: boolean }>> {
  return handleServerAction(async () => {
    // Vérifier l'authentification
    const { userId } = await requireAuth()

    // Validation
    const validation = validateWithZod(profileSchema, data)
    if (!validation.success) {
      return errorResult(validation.error, validation.errors)
    }

    const validatedData = validation.data

    // Récupérer l'utilisateur actuel
    const user = await db.user.findUnique({
      where: { id: userId },
    })

    if (!user) {
      return errorResult('Utilisateur non trouvé')
    }

    // Préparer les données de mise à jour
    const updateData: any = {
      firstName: validatedData.firstName || null,
      lastName: validatedData.lastName || null,
      mobile: validatedData.mobile || null,
      biography: validatedData.biography || null,
      skills: validatedData.skills || '',
      lastModified: Math.floor(Date.now() / 1000),
    }

    // Mettre à jour les liens sociaux si fournis
    if (validatedData.socialLinks) {
      const socialLinks: UserSocialLinks = parseJsonField(user.socialLinks, {})
      Object.assign(socialLinks, validatedData.socialLinks)
      updateData.socialLinks = stringifyJsonField(socialLinks)
    }

    // Mettre à jour l'utilisateur
    await db.user.update({
      where: { id: userId },
      data: updateData,
    })

    return successResult({ updated: true }, 'Profil mis à jour avec succès')
  })
}
