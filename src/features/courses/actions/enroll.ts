'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, requireAuth, errorResult, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour s'inscrire à un cours
 */
export async function enrollCourseAction(
  courseId: number
): Promise<ServerActionResult<{ enrollmentId: number }>> {
  return handleServerAction(async () => {
    // Vérifier l'authentification
    const { userId } = await requireAuth()

    // Vérifier que le cours existe
    const course = await db.course.findUnique({
      where: { id: courseId },
    })

    if (!course) {
      return errorResult('Cours non trouvé')
    }

    // Vérifier si l'utilisateur est déjà inscrit
    const existingEnrollment = await db.enrol.findFirst({
      where: {
        userId,
        courseId,
      },
    })

    if (existingEnrollment) {
      return errorResult('Vous êtes déjà inscrit à ce cours')
    }

    // Créer l'inscription
    const enrollment = await db.enrol.create({
      data: {
        userId,
        courseId,
        dateAdded: Math.floor(Date.now() / 1000),
        lastModified: Math.floor(Date.now() / 1000),
        isSelfPaced: 0,
        giftedBy: 0,
      },
    })

    // Créer l'historique de visionnage
    await db.watchHistory.create({
      data: {
        courseId,
        studentId: userId,
        completedLesson: '[]',
        courseProgress: 0,
        quizResult: '[]',
        dateAdded: Math.floor(Date.now() / 1000).toString(),
        dateUpdated: Math.floor(Date.now() / 1000).toString(),
      },
    })

    return successResult(
      { enrollmentId: enrollment.id },
      'Inscription au cours réussie'
    )
  })
}
