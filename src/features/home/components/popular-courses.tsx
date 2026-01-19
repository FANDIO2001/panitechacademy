'use client'

// Composant pour afficher les cours populaires

import { CourseCard } from '@/features/courses/components/course-card'

interface PopularCoursesProps {
  courses: any[]
  title?: string
  description?: string
}

export function PopularCourses({
  courses,
  title = 'Cours les plus populaires',
  description,
}: PopularCoursesProps) {
  // Log pour déboguer côté client
  console.log('[PopularCourses] Composant rendu avec:', {
    coursesCount: courses?.length || 0,
    title,
    hasDescription: !!description
  })
  
  // Note: Dans le PHP original, le carousel utilise Slick Slider
  // Pour l'instant, on utilise un scroll horizontal simple
  // Les boutons de navigation seront ajoutés via CSS si nécessaire

  // Toujours afficher la section, même sans cours
  // if (!courses || courses.length === 0) {
  //   return null
  // }

  return (
    <section className="course-carousel-area">
      <div className="container-lg">
        <div className="row">
          <div className="col">
            <h2 className="course-carousel-title">{title}</h2>
            {description && (
              <p className="text-center lead">{description}</p>
            )}
            <div className="course-carousel">
              {courses && courses.length > 0 ? (
                courses.map((course) => (
                  <div key={course.id} className="course-box-wrap">
                    <CourseCard course={course} />
                  </div>
                ))
              ) : (
                <div className="text-center w-100 py-4">
                  <p className="mb-0 text-muted">No courses available right now. Check back soon.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
