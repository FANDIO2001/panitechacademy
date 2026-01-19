'use client'

// Client Component pour les détails d'un cours

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/hooks/use-auth'
import { enrollCourseAction } from '@/features/courses/actions/enroll'

interface CourseDetailsClientProps {
  course: any
}

export function CourseDetailsClient({ course }: CourseDetailsClientProps) {
  const { isAuthenticated } = useAuth()
  const [isEnrolling, setIsEnrolling] = useState(false)

  const courseUrl = `/course/${course.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}/${course.id}`

  const displayPrice =
    course.isFreeCourse === 1
      ? 'Gratuit'
      : course.discountedPrice && course.discountedPrice < course.price
      ? course.discountedPrice
      : course.price

  const originalPrice =
    course.discountedPrice && course.discountedPrice < course.price
      ? course.price
      : null

  async function handleEnroll() {
    if (!isAuthenticated) {
      window.location.href = `/login?redirect=${encodeURIComponent(courseUrl)}`
      return
    }

    setIsEnrolling(true)
    try {
      const result = await enrollCourseAction(course.id)
      if (result.success) {
        window.location.href = `/dashboard/student/my-courses`
      } else {
        alert(result.error)
      }
    } catch (error) {
      alert('Une erreur est survenue')
    } finally {
      setIsEnrolling(false)
    }
  }

  return (
    <>
      {/* Hero Section */}
      <section
        id="hero_in"
        className="courses"
        style={{
          background: `url(${course.thumbnail || '/uploads/course_thumbnails/placeholder.png'}) center center no-repeat`,
        }}
      >
        <div className="banner-img">
          <div className="wrapper">
            <div className="container">
              <h1 className="fadeInUp">
                <span></span>
                {course.title}
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation sticky */}
      <section className="course-content-area">
        <nav className="secondary_nav sticky_horizontal" id="sticky_horizontal">
          <div className="container">
            <ul className="clearfix">
              <li>
                <a href="#description" className="active">
                  Description
                </a>
              </li>
              <li>
                <a href="#requirement">Prérequis</a>
              </li>
              <li>
                <a href="#schedule">Programme</a>
              </li>
              <li>
                <a href="#lessons">Leçons</a>
              </li>
              <li>
                <a href="#instructor">Instructeur</a>
              </li>
              <li>
                <a href="#reviews">Avis</a>
              </li>
            </ul>
          </div>
        </nav>

        <div className="container">
          <div className="row">
            {/* Contenu principal */}
            <div className="col-lg-8 order-last order-lg-first radius-10 mt-4 bg-white p-30-40">
              {/* Badges */}
              <br />
              {course.type === 'live' && (
                <span className="course-badge-class-live live">
                  Instructor-led
                </span>
              )}
              {course.type === 'offline' && (
                <span className="course-badge-class-offline offline">
                  HYBRID
                </span>
              )}
              {course.type === 'online' && (
                <span className="course-badge-class-online online">
                  Self-Paced
                </span>
              )}
              {course.isBestSeller === '1' && (
                <span className="course-badge-class-live live ms-2">
                  Best Seller
                </span>
              )}
              <br />

              {/* Description */}
              <div id="description" className="description-box view-more-parent">
                <div
                  className="view-more"
                  onClick={(e) => {
                    const target = e.currentTarget
                    const content = target.nextElementSibling
                    if (content) {
                      content.classList.toggle('expanded')
                      target.textContent = content.classList.contains('expanded')
                        ? '- Voir moins'
                        : '+ Voir plus'
                    }
                  }}
                >
                  + Voir plus
                </div>
                <h2 className="h3">Description du cours {course.title}</h2>
                <div className="description-content-wrap">
                  <div
                    className="description-content"
                    dangerouslySetInnerHTML={{
                      __html: course.description || '',
                    }}
                  />
                </div>
              </div>

              {/* Ce que vous apprendrez */}
              {course.outcomes && (
                <div className="box-top-border">
                  <div className="what-you-get-title">
                    <h2 className="h3">
                      Ce que vous apprendrez dans ce cours {course.title} ?
                    </h2>
                  </div>
                  <ul className="list-unstyled">
                    {JSON.parse(course.outcomes || '[]').map(
                      (outcome: string, index: number) => (
                        <li key={index}>
                          <span style={{ fontSize: '20px' }}>
                            <i className="far fa-check-circle"></i>
                          </span>
                          {outcome}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}

              {/* Prérequis */}
              {course.requirements && (
                <div
                  className="requirements-box box-top-border"
                  id="requirement"
                >
                  <div className="requirements-title">
                    <h2 className="h3">Prérequis</h2>
                  </div>
                  <div className="requirements-content">
                    <ul className="list-unstyled">
                      {JSON.parse(course.requirements || '[]').map(
                        (requirement: string, index: number) => (
                          <li key={index}>
                            <span style={{ fontSize: '20px' }}>
                              <i className="far fa-check-circle"></i>
                            </span>
                            {requirement}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              )}

              {/* Programme (Sections et Leçons) */}
              {course.sections && course.sections.length > 0 && (
                <div id="lessons" className="box-top-border">
                  <h2 className="h3">Programme du cours</h2>
                  <div className="course-curriculum">
                    {course.sections.map((section: any) => (
                      <div key={section.id} className="section-item mb-4">
                        <h4 className="section-title">{section.title}</h4>
                        {section.lessons && section.lessons.length > 0 && (
                          <ul className="lesson-list">
                            {section.lessons.map((lesson: any) => (
                              <li key={lesson.id} className="lesson-item">
                                <i className="fas fa-play-circle me-2"></i>
                                {lesson.title}
                                {lesson.duration && (
                                  <span className="float-end text-muted">
                                    {lesson.duration}
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Instructeur */}
              {course.creatorUser && (
                <div id="instructor" className="box-top-border">
                  <h2 className="h3">À propos de l&apos;instructeur</h2>
                  <div className="instructor-details">
                    <div className="row">
                      <div className="col-md-3">
                        <img
                          src={
                            course.creatorUser.image ||
                            '/default-avatar.png'
                          }
                          alt={course.creatorUser.firstName}
                          className="img-fluid rounded-circle"
                          style={{ width: '100px', height: '100px' }}
                        />
                      </div>
                      <div className="col-md-9">
                        <h4>
                          {course.creatorUser.firstName}{' '}
                          {course.creatorUser.lastName}
                        </h4>
                        {course.creatorUser.biography && (
                          <p
                            dangerouslySetInnerHTML={{
                              __html: course.creatorUser.biography,
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Avis */}
              <div id="reviews" className="box-top-border">
                <h2 className="h3">Avis des étudiants</h2>
                <p className="text-muted">
                  Les avis seront affichés ici une fois implémentés.
                </p>
              </div>
            </div>

            {/* Sidebar avec prix et inscription */}
            <div className="col-lg-4 order-first order-lg-last">
              <div className="course-sidebar bg-white radius-10 p-4 mt-4 sticky-top">
                <div className="course-price-box text-center mb-4">
                  {course.isFreeCourse === 1 ? (
                    <h2 className="text-primary">Gratuit</h2>
                  ) : (
                    <>
                      <h2 className="text-primary">
                        {typeof displayPrice === 'number'
                          ? `${displayPrice.toFixed(2)} €`
                          : displayPrice}
                      </h2>
                      {originalPrice && (
                        <p className="text-muted text-decoration-line-through">
                          {originalPrice.toFixed(2)} €
                        </p>
                      )}
                    </>
                  )}
                </div>

                <div className="course-features mb-4">
                  <ul className="list-unstyled">
                    <li>
                      <i className="fas fa-check-circle text-success me-2"></i>
                      Accès à vie
                    </li>
                    <li>
                      <i className="fas fa-check-circle text-success me-2"></i>
                      Certificat de complétion
                    </li>
                    <li>
                      <i className="fas fa-check-circle text-success me-2"></i>
                      Support 24/7
                    </li>
                  </ul>
                </div>

                <button
                  className="btn btn-primary w-100 btn-lg"
                  onClick={handleEnroll}
                  disabled={isEnrolling}
                >
                  {isEnrolling
                    ? 'Inscription...'
                    : course.isFreeCourse === 1
                    ? 'S\'inscrire gratuitement'
                    : 'Acheter maintenant'}
                </button>

                <div className="mt-3 text-center">
                  <small className="text-muted">
                    Garantie satisfait ou remboursé de 30 jours
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
