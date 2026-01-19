'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer les sliders
 */
export async function getSlidersAction(): Promise<
  ServerActionResult<{ sliders: any[] }>
> {
  return handleServerAction(async () => {
    const sliders = await db.slider.findMany({
      where: {
        status: 1,
      },
      orderBy: {
        id: 'asc',
      },
    })

    return successResult({ sliders })
  })
}
