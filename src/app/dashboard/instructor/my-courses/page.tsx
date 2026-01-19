// Page Mes Cours - Dashboard Instructeur

import { Metadata } from 'next'
import { getInstructorCoursesAction } from '@/features/instructor/actions/get-my-courses'
import { InstructorCoursesClient } from '@/features/instructor/components/instructor-courses-client'

export const metadata: Metadata = {
  title: 'Mes Cours | Dashboard Instructeur',
  description: 'Gérer vos cours',
}

interface MyCoursesPageProps {
  searchParams: {
    type?: 'active' | 'pending' | 'draft'
  }
}

export default async function InstructorMyCoursesPage({
  searchParams,
}: MyCoursesPageProps) {
  const type = searchParams.type || 'active'
  const coursesResult = await getInstructorCoursesAction(type)
  const courses = coursesResult.success ? coursesResult.data.courses : []
  const counts = coursesResult.success ? coursesResult.data.counts : { active: 0, pending: 0, draft: 0 }

  return <InstructorCoursesClient courses={courses} counts={counts} currentType={type} />
}
