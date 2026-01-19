'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, requireAuth, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer les notifications de l'étudiant
 */
export async function getNotificationsAction(): Promise<
  ServerActionResult<{ notifications: any[] }>
> {
  return handleServerAction(async () => {
    const { userId } = await requireAuth()

    // Récupérer les notifications de l'utilisateur
    const notifications = await db.notification.findMany({
      where: {
        userId,
      },
      orderBy: {
        dateAdded: 'desc',
      },
      take: 50, // Limiter à 50 dernières notifications
    })

    return successResult({ notifications })
  })
}
