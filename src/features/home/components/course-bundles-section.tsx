'use client'

// Section des Course Bundles - Career Pathway Course Bundles

import Link from 'next/link'
import { useRef, useState, useEffect } from 'react'

interface CourseBundlesSectionProps {
  bundles?: any[]
}

export function CourseBundlesSection({ bundles = [] }: CourseBundlesSectionProps) {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScrollButtons = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current
      const threshold = 5 // Tolérance pour les erreurs d'arrondi
      setCanScrollLeft(scrollLeft > threshold)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - threshold)
    }
  }

  useEffect(() => {
    // Delay to ensure DOM is fully rendered
    const timer = setTimeout(() => {
      checkScrollButtons()
    }, 100)
    
    const carousel = carouselRef.current
    if (carousel) {
      carousel.addEventListener('scroll', checkScrollButtons)
      window.addEventListener('resize', checkScrollButtons)
      return () => {
        clearTimeout(timer)
        carousel.removeEventListener('scroll', checkScrollButtons)
        window.removeEventListener('resize', checkScrollButtons)
      }
    }
    return () => clearTimeout(timer)
  }, [bundles])

  const scrollLeft = () => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.querySelector('.course-box-wrap')?.clientWidth || 350
      const gap = 20
      carouselRef.current.scrollBy({ left: -(cardWidth + gap), behavior: 'smooth' })
    }
  }

  const scrollRight = () => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.querySelector('.course-box-wrap')?.clientWidth || 350
      const gap = 20
      carouselRef.current.scrollBy({ left: cardWidth + gap, behavior: 'smooth' })
    }
  }
  const getCourseImageUrl = (courseThumbnail: string | null) => {
    if (!courseThumbnail) return '/api/images/course-thumbnails/placeholder.png'
    if (courseThumbnail.startsWith('http')) return courseThumbnail
    return `/api/images/course-thumbnails/${courseThumbnail}`
  }

  const getCoursePrice = (course: any) => {
    if (course.isFreeCourse) return 'Free'
    if (course.discountFlag && course.discountedPrice)
      return `$${parseFloat(course.discountedPrice).toFixed(2)}`
    return `$${parseFloat(course.price).toFixed(2)}`
  }

  const truncateText = (text: string, maxLength: number = 25) => {
    if (!text) return ''
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength).trim() + '...'
  }

  const formatPrice = (price: number | string | null | undefined) => {
    const priceStr = parseFloat(String(price || 0)).toFixed(2)
    const formatted = `$${priceStr}`
    if (formatted.length > 25) {
      return formatted.substring(0, 22) + '...'
    }
    return formatted
  }

  return (
    <section className="course-carousel-area py-2" id="course_bundles_container">
      <div className="container-fluid">
        <h2 className="course-carousel-title mb-4">
          Master In-Demand Skills with Our Career Pathway Course Bundles
        </h2>
        <p className="text-center lead mb-4">
          Ready to start or advance your career? Our career pathway bundles offer a structured learning experience, combining essential courses to help you achieve your specific career goals. Discover the right path for you.
        </p>
        <div className="course-carousel-2-wrapper position-relative">
          {canScrollLeft && (
            <button
              className="course-carousel-nav course-carousel-prev"
              onClick={scrollLeft}
              aria-label="Previous"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
          )}
          {canScrollRight && (
            <button
              className="course-carousel-nav course-carousel-next"
              onClick={scrollRight}
              aria-label="Next"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          )}
          <div className="course-carousel-2" ref={carouselRef}>
          {bundles && bundles.length > 0 ? (
            bundles.map((bundle) => {
              const courseIds = bundle.courseIds ? JSON.parse(bundle.courseIds) : []
              const sortedCourseIds = [...courseIds].sort((a, b) => a - b)
              const courses = bundle.courses || []

              return (
                <div key={bundle.id} className="course-box-wrap">
                  <div className="course-box">
                    <Link href={`/course-bundles/${bundle.id}`}>
                      <div className="card-header course-bundle-header">
                        <div className="row align-items-center">
                          <div className="col-sm-6 d-flex align-items-start justify-content-between">
                            <h4 className="mb-0" title={bundle.title}>{truncateText(bundle.title, 25)}</h4>
                            <h3 className="course-bundle-price mb-0 mt-0" title={`$${parseFloat(bundle.price || 0).toFixed(2)}`}>
                              {formatPrice(bundle.price)}
                            </h3>
                          </div>
                          <div className="col-sm-3 text-center d-flex align-items-start justify-content-center">
                            <div className="course-bundle-counts">
                              <span className="course-count-number">{sortedCourseIds.length}</span>
                              <span className="course-count-label"> Courses</span>
                            </div>
                          </div>
                          <div className="col-sm-3"></div>
                        </div>
                        <hr className="course-bundle-header-separator" />
                      </div>
                    </Link>
                    <div className="card-body">
                      <div className="row course_bundle_box tinyscroll">
                        {courses.length > 0 ? (
                          courses.map((course: any) => (
                            <div key={course.id} className="col-12 mb-2">
                              <Link
                                href={`/course/${course.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}/${course.id}`}
                                target="_blank"
                                className="course-bundle-course-link"
                                rel="noopener noreferrer"
                              >
                                <div className="row align-items-center">
                                  <div className="col-sm-3">
                                    <img
                                      src={getCourseImageUrl(course.courseThumbnail)}
                                      alt="Course Thumbnail"
                                      className="img-fluid course-bundle-courses-thumb"
                                      onError={(e) => {
                                        e.currentTarget.src = '/api/images/course-thumbnails/placeholder.png'
                                      }}
                                    />
                                  </div>
                                  <div className="col-sm-9 d-flex align-items-start justify-content-between">
                                    <p className="text-dark m-0 cursor-pointer text-12 flex-grow-1">
                                      {course.title}
                                    </p>
                                    <b className="course-item-price ms-2 flex-shrink-0">
                                      {getCoursePrice(course)}
                                    </b>
                                  </div>
                                </div>
                                <hr style={{ border: '1px solid #d5e5e5', margin: '10px 0px' }} />
                              </Link>
                            </div>
                          ))
                        ) : (
                          <div className="col-12 py-2">
                            <p className="text-muted text-center text-12">
                              No courses available
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="d-flex course-bundle-footer">
                        <Link
                          href={`/course-bundles/${bundle.id}`}
                          className="btn btn-primary btn-block"
                        >
                          Bundle Details
                        </Link>
                        <Link
                          href={`/course-bundles/${bundle.id}`}
                          className="btn btn-primary btn-block"
                        >
                          ${parseFloat(bundle.price || 0).toFixed(2)} Buy Now
                        </Link>
                      </div>
                      <div className="row bundle-slider closed" id={`gif_loader_${bundle.id}`}></div>
                      <div className="row bundle-slider closed" id={`course_of_bundle_${bundle.id}`}></div>
                    </div>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="text-center w-100 py-4">
              <p className="mb-0 text-muted">No course bundles available right now. Check back soon.</p>
            </div>
          )}
          </div>
          {bundles && bundles.length > 3 && canScrollRight && (
            <div className="text-center mt-4">
              <button
                className="btn btn-primary course-bundles-load-more"
                onClick={scrollRight}
                aria-label="Voir plus de bundles"
              >
                <i className="fas fa-chevron-right me-2"></i>
                Voir plus de bundles
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
