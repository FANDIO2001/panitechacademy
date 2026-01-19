'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'
import { CourseFilters } from '@/types/api'

/**
 * Server Action pour récupérer la liste des cours
 */
export async function getCoursesAction(
  filters?: CourseFilters
): Promise<ServerActionResult<{ courses: any[]; total: number }>> {
  return handleServerAction(async () => {
    const {
      categoryId,
      subCategoryId,
      search,
      level,
      priceMin,
      priceMax,
      isFree,
      isTopCourse,
      isBestSeller,
      language,
      rating,
      sortBy,
      page = 1,
      limit = 12,
    } = filters || {}

    const skip = (page - 1) * limit

    // Construire les conditions WHERE
    const where: any = {
      status: 'active',
    }
    
    // Filtrer par frontendVisibility si nécessaire
    // Note: On inclut tous les cours actifs, frontendVisibility peut être NULL ou 'Yes'

    if (categoryId) {
      where.categoryId = categoryId
    }

    if (subCategoryId) {
      where.subCategoryId = subCategoryId
    }

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { shortDescription: { contains: search } },
        { description: { contains: search } },
      ]
    }

    if (level) {
      where.level = level
    }

    if (priceMin !== undefined || priceMax !== undefined) {
      where.price = {}
      if (priceMin !== undefined) where.price.gte = priceMin
      if (priceMax !== undefined) where.price.lte = priceMax
    }

    if (isFree !== undefined) {
      where.isFreeCourse = isFree ? 1 : 0
    }

    if (isTopCourse) {
      where.isTopCourse = 1
    }

    if (isBestSeller) {
      where.isBestSeller = '1'
    }

    if (language) {
      where.language = language
    }

    // Note: Le filtrage par rating nécessite une jointure avec la table rating
    // Pour l'instant, on ignore ce filtre car il nécessite une requête plus complexe
    // TODO: Implémenter le filtrage par rating avec jointure

    // Gestion du tri
    let orderBy: any = { dateAdded: 'desc' }
    if (sortBy) {
      switch (sortBy) {
        case 'popularity':
          // Utiliser dateAdded comme indicateur de popularité (rating n'existe pas dans la BD)
          orderBy = { dateAdded: 'desc' }
          break
        case 'price_low':
          orderBy = { price: 'asc' }
          break
        case 'price_high':
          orderBy = { price: 'desc' }
          break
        case 'newest':
        default:
          orderBy = { dateAdded: 'desc' }
      }
    }

    // Récupérer les cours
    const [courses, total] = await Promise.all([
      db.course.findMany({
        where,
        // Relations temporairement désactivées pour éviter l'erreur P2022
        // include: {
        //   category: true,
        //   creatorUser: {
        //     select: {
        //       id: true,
        //       firstName: true,
        //       lastName: true,
        //       image: true,
        //     },
        //   },
        // },
        skip,
        take: limit,
        orderBy,
      }),
      db.course.count({ where }),
    ])

    return successResult({
      courses,
      total,
    })
  })
}
