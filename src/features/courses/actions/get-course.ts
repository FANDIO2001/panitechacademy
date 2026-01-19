'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, errorResult, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer un cours par ID
 */
export async function getCourseAction(
  courseId: number
): Promise<ServerActionResult<{ course: any }>> {
  return handleServerAction(async () => {
    const course = await db.course.findUnique({
      where: { id: courseId },
      include: {
        category: true,
        creatorUser: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            image: true,
            biography: true,
            skills: true,
          },
        },
        sections: {
          include: {
            lessons: {
              orderBy: {
                order: 'asc',
              },
            },
          },
          orderBy: {
            order: 'asc',
          },
        },
      },
    })

    if (!course) {
      return errorResult('Cours non trouvé')
    }

    // Vérifier la visibilité frontend
    if (!course.frontendVisibility?.includes('Yes')) {
      return errorResult('Ce cours n\'est pas disponible')
    }

    return successResult({ course })
  })
}
