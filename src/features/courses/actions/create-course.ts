'use server'

import { db, stringifyJsonField } from '@/lib/db/connection'
import { validateWithZod, handleServerAction, requireInstructorOrAdmin, errorResult, successResult } from '@/lib/server-actions'
import { courseSchema, type CourseFormData } from '@/types/forms'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour créer un cours
 */
export async function createCourseAction(
  data: CourseFormData
): Promise<ServerActionResult<{ courseId: number }>> {
  return handleServerAction(async () => {
    // Vérifier les permissions (instructeur ou admin)
    await requireInstructorOrAdmin()
    const { userId } = await requireAuth()

    // Validation
    const validation = validateWithZod(courseSchema, data)
    if (!validation.success) {
      return errorResult(validation.error, validation.errors)
    }

    const validatedData = validation.data

    // Créer le cours
    const course = await db.course.create({
      data: {
        title: validatedData.title,
        shortDescription: validatedData.shortDescription || null,
        description: validatedData.description || null,
        categoryId: validatedData.categoryId || null,
        subCategoryId: validatedData.subCategoryId || null,
        price: validatedData.price || null,
        discountFlag: validatedData.discountFlag ? 1 : 0,
        discountedPrice: validatedData.discountedPrice || null,
        level: validatedData.level || null,
        language: validatedData.language || null,
        requirements: validatedData.requirements || null,
        outcomes: validatedData.outcomes || null,
        metaKeywords: validatedData.metaKeywords || null,
        metaDescription: validatedData.metaDescription || null,
        isFreeCourse: validatedData.isFreeCourse ? 1 : 0,
        enableDripContent: validatedData.enableDripContent ? 1 : 0,
        frontendVisibility: 'Yes',
        status: 'active',
        type: validatedData.type || 'online',
        creator: userId,
        dateAdded: Math.floor(Date.now() / 1000),
        lastModified: Math.floor(Date.now() / 1000),
        isTopCourse: 0,
        isBestSeller: '0',
        multiInstructor: 0,
        timeLimit: 0,
      },
    })

    return successResult(
      { courseId: course.id },
      'Cours créé avec succès'
    )
  })
}
