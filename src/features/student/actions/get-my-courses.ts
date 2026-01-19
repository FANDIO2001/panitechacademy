'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, requireAuth, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer les cours de l'étudiant
 */
export async function getMyCoursesAction(): Promise<
  ServerActionResult<{ courses: any[] }>
> {
  return handleServerAction(async () => {
    const { userId } = await requireAuth()

    // Récupérer les inscriptions de l'utilisateur
    const enrollments = await db.enrol.findMany({
      where: {
        userId,
      },
      include: {
        course: {
          include: {
            category: true,
            creatorUser: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                image: true,
              },
            },
          },
        },
      },
      orderBy: {
        dateAdded: 'desc',
      },
    })

    // Récupérer l'historique de visionnage pour chaque cours
    const coursesWithProgress = await Promise.all(
      enrollments.map(async (enrollment) => {
        const watchHistory = await db.watchHistory.findFirst({
          where: {
            courseId: enrollment.courseId,
            studentId: userId,
          },
        })

        return {
          ...enrollment.course,
          enrollmentDate: enrollment.dateAdded,
          progress: watchHistory?.courseProgress || 0,
          completedLessons: watchHistory?.completedLesson
            ? JSON.parse(watchHistory.completedLesson)
            : [],
        }
      })
    )

    return successResult({ courses: coursesWithProgress })
  })
}
