import { NextResponse } from 'next/server'
import { testDatabaseConnection, testGetCategories } from '@/lib/db/test-connection'

/**
 * Route API pour tester la connexion à la base de données
 * GET /api/test-db
 */
export async function GET() {
  try {
    // Test de connexion
    const connectionTest = await testDatabaseConnection()
    
    // Test de récupération des catégories
    const categoriesTest = await testGetCategories()

    return NextResponse.json({
      timestamp: new Date().toISOString(),
      connection: connectionTest,
      categories: categoriesTest,
    })
  } catch (error: any) {
    return NextResponse.json(
      {
        timestamp: new Date().toISOString(),
        success: false,
        error: error.message || 'Erreur lors du test',
      },
      { status: 500 }
    )
  }
}
