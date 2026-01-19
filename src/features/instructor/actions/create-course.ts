'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, requireAuth, errorResult, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour créer un cours
 */
export async function createCourseAction(
  data: {
    title: string
    shortDescription: string
    description: string
    categoryId: number | null
    subCategoryId: number | null
    price: number
    discountedPrice?: number | null
    isFreeCourse: boolean
    level: string
    language: string
    outcomes?: string
    requirements?: string
    metaKeywords?: string
    metaDescription?: string
  }
): Promise<ServerActionResult<{ courseId: number }>> {
  return handleServerAction(async () => {
    const { userId } = await requireAuth()

    // Vérifier que l'utilisateur est instructeur
    const user = await db.user.findUnique({
      where: { id: userId },
    })

    if (!user || user.isInstructor !== 1) {
      return errorResult('Accès non autorisé. Vous devez être instructeur.')
    }

    // Valider les données
    if (!data.title || !data.shortDescription || !data.description) {
      return errorResult('Le titre, la description courte et la description complète sont requis')
    }

    // Créer le cours
    const course = await db.course.create({
      data: {
        title: data.title,
        shortDescription: data.shortDescription,
        description: data.description,
        categoryId: data.categoryId,
        subCategoryId: data.subCategoryId,
        userId,
        price: data.isFreeCourse ? 0 : data.price,
        discountedPrice: data.discountedPrice || null,
        isFreeCourse: data.isFreeCourse ? 1 : 0,
        level: data.level,
        language: data.language,
        outcomes: data.outcomes || '[]',
        requirements: data.requirements || '[]',
        metaKeywords: data.metaKeywords || '',
        metaDescription: data.metaDescription || '',
        status: 'draft', // Nouveau cours en brouillon
        frontendVisibility: 'No',
        dateAdded: Math.floor(Date.now() / 1000),
        lastModified: Math.floor(Date.now() / 1000),
        courseType: 'general',
        type: 'online',
      },
    })

    return successResult(
      { courseId: course.id },
      'Cours créé avec succès. Vous pouvez maintenant ajouter des sections et leçons.'
    )
  })
}
