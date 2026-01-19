// Page Créer un Cours - Dashboard Instructeur

import { Metadata } from 'next'
import { getCategoriesAction } from '@/features/home/actions'
import { CreateCourseClient } from '@/features/instructor/components/create-course-client'

export const metadata: Metadata = {
  title: 'Créer un Cours | Dashboard Instructeur',
  description: 'Créer un nouveau cours',
}

export default async function CreateCoursePage() {
  const categoriesResult = await getCategoriesAction()
  const categories = categoriesResult.success
    ? categoriesResult.data.categories
    : []

  return <CreateCourseClient categories={categories} />
}
