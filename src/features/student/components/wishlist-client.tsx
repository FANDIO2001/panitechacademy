'use client'

// Client Component pour la Wishlist

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { CourseCard } from '@/features/courses/components/course-card'
import { removeFromWishlistAction } from '@/features/student/actions/remove-from-wishlist'

interface WishlistClientProps {
  courses: any[]
}

export function WishlistClient({ courses: initialCourses }: WishlistClientProps) {
  const [courses, setCourses] = useState(initialCourses)
  const [isPending, startTransition] = useTransition()

  async function handleRemove(courseId: number) {
    startTransition(async () => {
      const result = await removeFromWishlistAction(courseId)
      if (result.success) {
        setCourses(courses.filter((c) => c.id !== courseId))
      } else {
        alert(result.error)
      }
    })
  }

  if (courses.length === 0) {
    return (
      <div className="user-dashboard-content">
        <div className="bg-white p-4 radius-10">
          <h2 className="mb-4">Ma liste de souhaits</h2>
          <div className="text-center py-5">
            <i className="far fa-heart text-muted" style={{ fontSize: '64px' }}></i>
            <p className="text-muted mt-3">
              Votre liste de souhaits est vide.
            </p>
            <Link href="/courses" className="btn btn-primary mt-3">
              Parcourir les cours
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="user-dashboard-content">
      <div className="bg-white p-4 radius-10">
        <h2 className="mb-4">Ma liste de souhaits ({courses.length})</h2>

        <div className="row">
          {courses.map((course) => (
            <div key={course.id} className="col-md-6 col-lg-4 mb-4">
              <div style={{ position: 'relative' }}>
                <button
                  className="btn btn-sm btn-danger"
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    zIndex: 10,
                  }}
                  onClick={() => handleRemove(course.id)}
                  disabled={isPending}
                >
                  <i className="fas fa-times"></i>
                </button>
                <CourseCard course={course} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
