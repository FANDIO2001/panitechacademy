// Page détails d'un cours

import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCourseAction } from '@/features/courses/actions/get-course'
import { CourseDetailsClient } from '@/features/courses/components/course-details-client'

interface CourseDetailsPageProps {
  params: {
    slug: string
    id: string
  }
}

export async function generateMetadata({
  params,
}: CourseDetailsPageProps): Promise<Metadata> {
  const courseId = parseInt(params.id)
  const courseResult = await getCourseAction(courseId)

  if (!courseResult.success || !courseResult.data.course) {
    return {
      title: 'Cours non trouvé | PaniTech Academy',
    }
  }

  const course = courseResult.data.course

  return {
    title: `${course.title} | PaniTech Academy`,
    description: course.shortDescription || course.description?.substring(0, 160),
    keywords: course.metaKeywords || '',
  }
}

export default async function CourseDetailsPage({
  params,
}: CourseDetailsPageProps) {
  const courseId = parseInt(params.id)

  if (isNaN(courseId)) {
    notFound()
  }

  const courseResult = await getCourseAction(courseId)

  if (!courseResult.success || !courseResult.data.course) {
    notFound()
  }

  const course = courseResult.data.course

  return <CourseDetailsClient course={course} />
}
