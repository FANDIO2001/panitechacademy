'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, requireAuth, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer l'historique d'achat de l'étudiant
 */
export async function getPurchaseHistoryAction(): Promise<
  ServerActionResult<{ purchases: any[] }>
> {
  return handleServerAction(async () => {
    const { userId } = await requireAuth()

    // Récupérer les paiements de l'utilisateur
    const payments = await db.payment.findMany({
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
              },
            },
          },
        },
      },
      orderBy: {
        dateAdded: 'desc',
      },
    })

    return successResult({ purchases: payments })
  })
}
