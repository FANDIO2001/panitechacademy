'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, requireAuth, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer les statistiques de l'instructeur
 */
export async function getInstructorStatisticsAction(): Promise<
  ServerActionResult<{
    totalCourses: number
    activeCourses: number
    pendingCourses: number
    draftCourses: number
    totalEnrollments: number
    totalRevenue: number
    pendingRevenue: number
  }>
> {
  return handleServerAction(async () => {
    const { userId } = await requireAuth()

    // Vérifier que l'utilisateur est instructeur
    const user = await db.user.findUnique({
      where: { id: userId },
    })

    if (!user || user.isInstructor !== 1) {
      throw new Error('Accès non autorisé')
    }

    // Compter les cours
    const [totalCourses, activeCourses, pendingCourses, draftCourses] =
      await Promise.all([
        db.course.count({ where: { userId } }),
        db.course.count({ where: { userId, status: 'active' } }),
        db.course.count({ where: { userId, status: 'pending' } }),
        db.course.count({ where: { userId, status: 'draft' } }),
      ])

    // Compter les inscriptions
    const courses = await db.course.findMany({
      where: { userId },
      select: { id: true },
    })

    const courseIds = courses.map((c) => c.id)
    const totalEnrollments = await db.enrol.count({
      where: { courseId: { in: courseIds } },
    })

    // Calculer les revenus
    const payments = await db.payment.findMany({
      where: {
        courseId: { in: courseIds },
        status: 'paid',
      },
      select: {
        amount: true,
      },
    })

    const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0)

    // Revenus en attente (à calculer selon la logique métier)
    const pendingRevenue = 0 // TODO: Implémenter selon la logique de paiement

    return successResult({
      totalCourses,
      activeCourses,
      pendingCourses,
      draftCourses,
      totalEnrollments,
      totalRevenue,
      pendingRevenue,
    })
  })
}
