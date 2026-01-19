// Page Mes Étudiants - Dashboard Instructeur

import { Metadata } from 'next'
import { getInstructorStudentsAction } from '@/features/instructor/actions/get-students'
import { StudentsClient } from '@/features/instructor/components/students-client'

export const metadata: Metadata = {
  title: 'Mes Étudiants | Dashboard Instructeur',
  description: 'Gérer vos étudiants',
}

export default async function StudentsPage() {
  const studentsResult = await getInstructorStudentsAction()
  const students = studentsResult.success ? studentsResult.data.students : []

  return <StudentsClient students={students} />
}
