'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer les catégories
 */
export async function getCategoriesAction(): Promise<
  ServerActionResult<{ categories: any[] }>
> {
  return handleServerAction(async () => {
    // Récupérer uniquement les catégories parent (parent = 0)
    // Ordre par ID (comme dans le site initial PHP qui n'a pas d'ORDER BY explicite)
    const categories = await db.category.findMany({
      where: {
        parent: 0,
      },
      include: {
        subCategories: {
          orderBy: {
            name: 'asc',
          },
        },
      },
      orderBy: {
        id: 'asc',
      },
    })

    return successResult({ categories })
  })
}
