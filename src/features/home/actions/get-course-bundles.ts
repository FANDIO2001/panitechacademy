'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer les course bundles WITH courses
 */
export async function getCourseBundlesAction(): Promise<
  ServerActionResult<{ bundles: any[] }>
> {
  return handleServerAction(async () => {
    // Récupérer les bundles depuis la table course_bundle
    const bundles = await db.courseBundle.findMany({
      orderBy: {
        id: 'desc',
      },
    })

    // Pour chaque bundle, charger les cours associés
    const bundlesWithCourses = await Promise.all(
      bundles.map(async (bundle) => {
        const courseIds = bundle.courseIds ? JSON.parse(bundle.courseIds) : []
        const sortedCourseIds = [...courseIds].sort((a, b) => a - b).slice(0, 3)

        // Récupérer les détails des courses
        // Convertir les IDs en nombres car Prisma attend des Int
        const courses = await Promise.all(
          sortedCourseIds.map(async (courseId) => {
            const courseIdNumber = typeof courseId === 'string' ? parseInt(courseId, 10) : courseId
            if (isNaN(courseIdNumber)) return null
            
            const course = await db.course.findUnique({
              where: { id: courseIdNumber },
              select: {
                id: true,
                title: true,
                courseThumbnail: true,
                price: true,
                isFreeCourse: true,
                discountFlag: true,
                discountedPrice: true,
              },
            })
            return course
          })
        )

        // Filtrer les courses nulles (supprimées)
        const validCourses = courses.filter((course) => course !== null)

        return {
          ...bundle,
          courses: validCourses,
        }
      })
    )

    console.log('[getCourseBundlesAction] Bundles trouvés:', bundlesWithCourses.length)
    bundlesWithCourses.forEach((b) => {
      console.log(`  Bundle: ${b.title}, Courses: ${b.courses.length}`)
    })

    // Retourner directement les données, handleServerAction les enveloppera
    return { bundles: bundlesWithCourses }
  })
}
