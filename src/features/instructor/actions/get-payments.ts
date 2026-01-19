'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, requireAuth, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer les paiements de l'instructeur
 */
export async function getInstructorPaymentsAction(): Promise<
  ServerActionResult<{ payments: any[]; totalRevenue: number }>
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

    // Récupérer les cours de l'instructeur
    const courses = await db.course.findMany({
      where: { userId },
      select: { id: true },
    })

    const courseIds = courses.map((c) => c.id)

    // Récupérer les paiements
    const payments = await db.payment.findMany({
      where: {
        courseId: { in: courseIds },
      },
      include: {
        course: {
          select: {
            id: true,
            title: true,
          },
        },
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
      orderBy: {
        dateAdded: 'desc',
      },
    })

    // Calculer le revenu total
    const totalRevenue = payments
      .filter((p) => p.status === 'paid')
      .reduce((sum, p) => sum + (p.amount || 0), 0)

    return successResult({ payments, totalRevenue })
  })
}
