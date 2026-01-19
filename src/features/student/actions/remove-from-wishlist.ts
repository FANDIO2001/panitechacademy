'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, requireAuth, errorResult, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour retirer un cours de la wishlist
 */
export async function removeFromWishlistAction(
  courseId: number
): Promise<ServerActionResult<{ removed: boolean }>> {
  return handleServerAction(async () => {
    const { userId } = await requireAuth()

    const wishlistItem = await db.wishlist.findFirst({
      where: {
        userId,
        courseId,
      },
    })

    if (!wishlistItem) {
      return errorResult('Ce cours n\'est pas dans votre liste de souhaits')
    }

    await db.wishlist.delete({
      where: {
        id: wishlistItem.id,
      },
    })

    return successResult({ removed: true }, 'Cours retiré de la liste de souhaits')
  })
}
