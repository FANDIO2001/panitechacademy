'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, requireAuth, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer la wishlist de l'étudiant
 */
export async function getWishlistAction(): Promise<
  ServerActionResult<{ courses: any[] }>
> {
  return handleServerAction(async () => {
    const { userId } = await requireAuth()

    // Récupérer les cours en wishlist
    const wishlistItems = await db.wishlist.findMany({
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

    const courses = wishlistItems.map((item) => item.course)

    return successResult({ courses })
  })
}
