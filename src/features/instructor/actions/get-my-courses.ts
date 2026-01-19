'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, requireAuth, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer les cours de l'instructeur
 */
export async function getInstructorCoursesAction(
  status?: 'active' | 'pending' | 'draft'
): Promise<ServerActionResult<{ courses: any[]; counts: { active: number; pending: number; draft: number } }>> {
  return handleServerAction(async () => {
    const { userId } = await requireAuth()

    // Vérifier que l'utilisateur est instructeur
    const user = await db.user.findUnique({
      where: { id: userId },
    })

    if (!user || user.isInstructor !== 1) {
      throw new Error('Accès non autorisé')
    }

    // Construire les conditions WHERE
    const where: any = {
      userId,
    }

    if (status === 'active') {
      where.status = 'active'
    } else if (status === 'pending') {
      where.status = 'pending'
    } else if (status === 'draft') {
      where.status = 'draft'
    }

    // Récupérer les cours
    const courses = await db.course.findMany({
      where,
      include: {
        category: true,
        _count: {
          select: {
            enrol: true,
          },
        },
      },
      orderBy: {
        dateAdded: 'desc',
      },
    })

    // Compter les cours par statut
    const [activeCount, pendingCount, draftCount] = await Promise.all([
      db.course.count({
        where: { userId, status: 'active' },
      }),
      db.course.count({
        where: { userId, status: 'pending' },
      }),
      db.course.count({
        where: { userId, status: 'draft' },
      }),
    ])

    return successResult({
      courses,
      counts: {
        active: activeCount,
        pending: pendingCount,
        draft: draftCount,
      },
    })
  })
}
