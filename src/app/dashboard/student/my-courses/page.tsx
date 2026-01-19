// Page Mes Cours - Dashboard Étudiant

import { Metadata } from 'next'
import { getMyCoursesAction } from '@/features/student/actions/get-my-courses'
import { MyCoursesClient } from '@/features/student/components/my-courses-client'

export const metadata: Metadata = {
  title: 'Mes Cours | Dashboard Étudiant',
  description: 'Vos cours inscrits',
}

export default async function MyCoursesPage() {
  const coursesResult = await getMyCoursesAction()
  const courses = coursesResult.success ? coursesResult.data.courses : []

  return <MyCoursesClient courses={courses} />
}
