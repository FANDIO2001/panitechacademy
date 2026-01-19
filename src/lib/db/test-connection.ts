'use server'

import { db } from './connection'

/**
 * Test de connexion à la base de données
 */
export async function testDatabaseConnection() {
  try {
    // Test simple : compter les utilisateurs
    const userCount = await db.user.count()
    
    // Test : récupérer les catégories
    const categoriesCount = await db.category.count()
    
    // Test : récupérer les cours
    const coursesCount = await db.course.count()
    
    return {
      success: true,
      message: 'Connexion à la base de données réussie',
      data: {
        users: userCount,
        categories: categoriesCount,
        courses: coursesCount,
      },
    }
  } catch (error: any) {
    return {
      success: false,
      message: 'Erreur de connexion à la base de données',
      error: error.message || 'Erreur inconnue',
      details: error,
    }
  }
}

/**
 * Test de récupération des catégories
 */
export async function testGetCategories() {
  try {
    const categories = await db.category.findMany({
      where: {
        parent: 0,
      },
      take: 5,
      include: {
        subCategories: {
          take: 3,
        },
      },
    })

    return {
      success: true,
      message: 'Catégories récupérées avec succès',
      data: {
        count: categories.length,
        categories: categories.map((cat) => ({
          id: cat.id,
          name: cat.name,
          slug: cat.slug,
          subCategoriesCount: cat.subCategories.length,
        })),
      },
    }
  } catch (error: any) {
    return {
      success: false,
      message: 'Erreur lors de la récupération des catégories',
      error: error.message || 'Erreur inconnue',
    }
  }
}
