'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour récupérer les cours populaires
 */
export async function getPopularCoursesAction(
  limit: number = 10
): Promise<ServerActionResult<{ courses: any[] }>> {
  console.log('[getPopularCoursesAction] Début de la fonction, limit:', limit)
  return handleServerAction(async () => {
    console.log('[getPopularCoursesAction] Dans handleServerAction')
    // Dans le site original, get_top_courses() récupère les cours avec is_top_course = 1
    // et frontend_visibility = 'Yes' et status = 'active'
    console.log('[getPopularCoursesAction] Avant la requête Prisma')
    const courses = await db.course.findMany({
      where: {
        status: 'active',
        isTopCourse: 1,
      },
      take: limit,
      orderBy: {
        dateAdded: 'desc',
      },
      include: {
        lessons: {
          select: {
            id: true,
            duration: true,
            lessonType: true,
          },
        },
        creatorUser: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            image: true,
          },
        },
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    })

    console.log('[getPopularCoursesAction] Courses trouvés:', courses.length)
    if (courses.length > 0) {
      console.log('[getPopularCoursesAction] Premier cours:', courses[0].id, courses[0].title)
    }

    // Calculer la durée totale et le nombre de leçons pour chaque cours
    const serializedCourses = await Promise.all(
      courses.map(async (course) => {
        // Calculer la durée totale (comme dans le PHP)
        let totalDuration = 0
        course.lessons.forEach((lesson) => {
          if (lesson.lessonType !== 'other' && lesson.lessonType !== 'text' && lesson.duration) {
            const timeArray = lesson.duration.split(':')
            if (timeArray.length === 3) {
              const hours = parseInt(timeArray[0]) || 0
              const minutes = parseInt(timeArray[1]) || 0
              const seconds = parseInt(timeArray[2]) || 0
              totalDuration += hours * 3600 + minutes * 60 + seconds
            }
          }
        })

        const hours = Math.floor(totalDuration / 3600)
        const minutes = Math.floor((totalDuration % 3600) / 60)
        const secs = totalDuration % 60
        const formattedDuration = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')} hours`

        // Calculer le nombre de leçons
        const lessonsCount = course.lessons.length

        // Récupérer les ratings depuis la table rating
        // Note: Si le modèle Rating n'existe pas encore dans Prisma, on utilise 0 par défaut
        let totalRating = 0
        let numberOfRatings = 0
        let averageRating = 0
        
        try {
          // Essayer de récupérer les ratings si le modèle existe
          const ratings = await (db as any).rating?.findMany({
            where: { 
              ratableId: course.id,
              ratableType: 'course'
            },
            select: { rating: true },
          }) || []
          
          totalRating = ratings.reduce((sum: number, r: any) => sum + (parseFloat(r.rating) || 0), 0)
          numberOfRatings = ratings.length
          averageRating = numberOfRatings > 0 ? Math.ceil(totalRating / numberOfRatings) : 0
        } catch (error) {
          // Si le modèle Rating n'existe pas, on utilise des valeurs par défaut
          console.log('[getPopularCoursesAction] Modèle Rating non disponible, utilisation de valeurs par défaut')
        }

        return {
          ...course,
          selfPacedPrice: course.selfPacedPrice ? Number(course.selfPacedPrice) : 0,
          courseDuration: formattedDuration,
          lessonsCount,
          averageRating,
          numberOfRatings,
        }
      })
    )

    // handleServerAction enveloppe automatiquement le retour dans successResult
    return { courses: serializedCourses }
  })
}
