'use client'

// Client Component pour Mes Cours

import Link from 'next/link'
import Image from 'next/image'

interface MyCoursesClientProps {
  courses: any[]
}

export function MyCoursesClient({ courses }: MyCoursesClientProps) {
  if (courses.length === 0) {
    return (
      <div className="user-dashboard-content">
        <div className="bg-white p-4 radius-10">
          <h2 className="mb-4">Mes cours</h2>
          <div className="text-center py-5">
            <i className="fas fa-book-open text-muted" style={{ fontSize: '64px' }}></i>
            <p className="text-muted mt-3">Vous n&apos;êtes inscrit à aucun cours pour le moment.</p>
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
        <h2 className="mb-4">Mes cours ({courses.length})</h2>

        <div className="row">
          {courses.map((course) => {
            const courseUrl = `/course/${course.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)/g, '')}/${course.id}`

            const watchUrl = `/dashboard/student/my-courses/${course.id}`

            return (
              <div key={course.id} className="col-md-6 col-lg-4 mb-4">
                <div className="course-box" style={{ position: 'relative' }}>
                  <div className="course-image">
                    <Link href={watchUrl}>
                      <img
                        src={
                          course.thumbnail ||
                          '/uploads/course_thumbnails/placeholder.png'
                        }
                        alt={course.title}
                        className="img-fluid"
                        onError={(e) => {
                          e.currentTarget.src =
                            '/uploads/course_thumbnails/placeholder.png'
                        }}
                      />
                    </Link>
                  </div>

                  <div className="course-details">
                    <h5 className="title">
                      <Link href={watchUrl}>{course.title}</Link>
                    </h5>

                    <div className="instructor-details">
                      {course.creatorUser && (
                        <span>
                          Par {course.creatorUser.firstName}{' '}
                          {course.creatorUser.lastName}
                        </span>
                      )}
                    </div>

                    {/* Barre de progression */}
                    <div className="course-progress mt-3">
                      <div className="progress" style={{ height: '8px' }}>
                        <div
                          className="progress-bar"
                          role="progressbar"
                          style={{ width: `${course.progress || 0}%` }}
                          aria-valuenow={course.progress || 0}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          {course.progress || 0}%
                        </div>
                      </div>
                      <small className="text-muted">
                        Progression: {course.progress || 0}%
                      </small>
                    </div>

                    <div className="mt-3">
                      <Link
                        href={watchUrl}
                        className="btn btn-primary btn-sm w-100"
                      >
                        Continuer le cours
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
