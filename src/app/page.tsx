// Page d'accueil - Server Component

import { Metadata } from 'next'
import {
  getSlidersAction,
  getCategoriesAction,
  getPopularCoursesAction,
  getCourseBundlesAction,
} from '@/features/home/actions'
import { getCoursesAction } from '@/features/courses/actions/get-courses'
import { getBannerSettings } from '@/lib/db/get-frontend-settings'
import { HeroBanner } from '@/features/home/components/hero-banner'
import { HomeFacts } from '@/features/home/components/home-facts'
import { CourseBundlesSection } from '@/features/home/components/course-bundles-section'
import { PopularCourses } from '@/features/home/components/popular-courses'

export const metadata: Metadata = {
  title: 'Accueil | PaniTech Academy',
  description: 'Plateforme d\'apprentissage en ligne - Développez vos compétences',
}

export default async function HomePage() {
  // Récupérer les données en parallèle
  // Gestion des erreurs pour chaque action
  let sliders: any[] = []
  let categories: any[] = []
  let popularCourses: any[] = []
  let latestCourses: any[] = []
  let totalCourses = 0
  let courseBundles: any[] = []

  // Récupérer les paramètres de la bannière depuis la BD
  const bannerSettings = await getBannerSettings()

  try {
    console.log('[HomePage] Début du chargement des données')
    const [
      slidersResult,
      categoriesResult,
      popularCoursesResult,
      latestCoursesResult,
      totalCoursesResult,
      courseBundlesResult,
    ] = await Promise.all([
      getSlidersAction().catch((err) => {
        console.error('[HomePage] Erreur sliders:', err)
        return { success: false, error: 'Erreur sliders' }
      }),
      getCategoriesAction().catch((err) => {
        console.error('[HomePage] Erreur catégories:', err)
        return { success: false, error: 'Erreur catégories' }
      }),
      getPopularCoursesAction(10).catch((err) => {
        console.error('[HomePage] Erreur cours populaires:', err)
        return { success: false, error: 'Erreur cours populaires' }
      }),
      getCoursesAction({ page: 1, limit: 10 }).catch((err) => {
        console.error('[HomePage] Erreur derniers cours:', err)
        return { success: false, error: 'Erreur derniers cours' }
      }),
      getCoursesAction({ page: 1, limit: 1 }).catch((err) => {
        console.error('[HomePage] Erreur total:', err)
        return { success: false, error: 'Erreur total' }
      }),
      getCourseBundlesAction().catch((err) => {
        console.error('[HomePage] Erreur course bundles:', err)
        return { success: false, error: 'Erreur course bundles' }
      }),
    ])
    console.log('[HomePage] Toutes les actions sont terminées')

    sliders = slidersResult.success ? slidersResult.data.sliders : []
    categories = categoriesResult.success
      ? categoriesResult.data.categories
      : []
    // Log pour déboguer AVANT le traitement
    console.log('[HomePage] Popular courses result RAW:', {
      success: popularCoursesResult.success,
      hasData: !!popularCoursesResult.data,
      dataType: typeof popularCoursesResult.data,
      dataKeys: popularCoursesResult.data ? Object.keys(popularCoursesResult.data) : [],
      error: popularCoursesResult.success ? undefined : popularCoursesResult.error
    })
    
    if (popularCoursesResult.success && popularCoursesResult.data) {
      // handleServerAction enveloppe dans successResult, donc data.courses devrait exister
      if (popularCoursesResult.data.courses) {
        popularCourses = popularCoursesResult.data.courses
      } else if (Array.isArray(popularCoursesResult.data)) {
        popularCourses = popularCoursesResult.data
      } else if (popularCoursesResult.data.data?.courses) {
        popularCourses = popularCoursesResult.data.data.courses
      }
    }
    
    // Log pour déboguer APRÈS le traitement
    console.log('[HomePage] Popular courses final:', {
      coursesCount: popularCourses.length,
      firstCourse: popularCourses[0] || null
    })
    latestCourses = latestCoursesResult.success && latestCoursesResult.data?.courses
      ? latestCoursesResult.data.courses
      : []
    totalCourses = totalCoursesResult.success
      ? totalCoursesResult.data.total
      : 0
    courseBundles = courseBundlesResult.success && courseBundlesResult.data?.bundles
      ? courseBundlesResult.data.bundles
      : []
    
    // Log pour déboguer (à retirer en production)
    if (!courseBundlesResult.success) {
      console.error('[HomePage] Erreur course bundles:', courseBundlesResult.error)
    } else {
      console.log('[HomePage] Course bundles récupérés:', courseBundles.length)
    }
  } catch (error) {
    console.error('Erreur lors du chargement de la page d\'accueil:', error)
    // Continuer avec des valeurs par défaut
  }

  return (
    <>
      {/* Hero Banner */}
      <HeroBanner
        bannerTitle={bannerSettings.banner_title || 'No Experience? No Problem'}
        bannerSubtitle={bannerSettings.banner_sub_title || "We'll Get You Job-Ready in 6 months or less"}
        bannerDescription={bannerSettings.banner_description || ''}
        bannerImage={bannerSettings.banner_image ? `/uploads/system/${bannerSettings.banner_image}` : '/uploads/system/banner_image.jpg'}
      />

      {/* Home Facts */}
      <HomeFacts totalCourses={totalCourses} />

      {/* Course Bundles Section */}
      <CourseBundlesSection bundles={courseBundles} />

      {/* Top-Rated & Best Selling Courses */}
      <PopularCourses
        courses={popularCourses || []}
        title="Top-Rated & Best Selling Courses: See What Learners in Hyattsville Are Choosing"
        description="Explore our collection of top-rated and best-selling courses, reflecting the preferences and success of learners just like you in the Hyattsville area. Find out why these courses are so popular and start your learning journey today."
      />

      {/* Latest Courses */}
      {latestCourses.length > 0 && (
        <PopularCourses
          courses={latestCourses}
          title="Top 10 des nouveaux cours"
          description="Découvrez nos derniers cours ajoutés"
        />
      )}
    </>
  )
}
