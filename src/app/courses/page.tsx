// Page liste des cours avec filtres

import { Metadata } from 'next'
import { CoursesPageClient } from '@/features/courses/components/courses-page-client'
import { getCoursesAction } from '@/features/courses/actions/get-courses'
import { getCategoriesAction } from '@/features/home/actions'

export const metadata: Metadata = {
  title: 'Cours | PaniTech Academy',
  description: 'Découvrez tous nos cours disponibles',
}

interface CoursesPageProps {
  searchParams: {
    query?: string
    category?: string
    price?: string
    level?: string
    language?: string
    rating?: string
    sort_by?: string
    page?: string
  }
}

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  // Récupérer les catégories pour les filtres
  const categoriesResult = await getCategoriesAction()
  const categories = categoriesResult.success
    ? categoriesResult.data.categories
    : []

  // Construire les filtres depuis les searchParams
  const filters: any = {
    page: parseInt(searchParams.page || '1'),
    limit: 12,
  }

  if (searchParams.query) {
    filters.search = searchParams.query
  }

  if (searchParams.category && searchParams.category !== 'all') {
    // Vérifier si c'est une catégorie ou sous-catégorie
    const categoryId = parseInt(searchParams.category)
    const category = categories.find((c: any) => c.id === categoryId)
    if (category) {
      if (category.parent === 0 || !category.parent) {
        filters.categoryId = categoryId
      } else {
        filters.subCategoryId = categoryId
      }
    }
  }

  if (searchParams.price && searchParams.price !== 'all') {
    filters.isFree = searchParams.price === 'free'
  }

  if (searchParams.level && searchParams.level !== 'all') {
    filters.level = searchParams.level
  }

  if (searchParams.language && searchParams.language !== 'all') {
    filters.language = searchParams.language
  }

  if (searchParams.rating && searchParams.rating !== 'all') {
    filters.rating = parseInt(searchParams.rating)
  }

  if (searchParams.sort_by) {
    filters.sortBy = searchParams.sort_by as any
  }

  // Récupérer les cours
  const coursesResult = await getCoursesAction(filters)
  const courses = coursesResult.success ? coursesResult.data.courses : []
  const total = coursesResult.success ? coursesResult.data.total : 0

  return (
    <CoursesPageClient
      courses={courses}
      total={total}
      categories={categories}
      currentFilters={searchParams}
    />
  )
}
