'use client'

// Carte de cours - Design original

import Link from 'next/link'
import Image from 'next/image'

interface CourseCardProps {
  course: {
    id: number
    title: string
    shortDescription?: string
    thumbnail?: string
    courseThumbnail?: string
    price: number
    discountedPrice?: number
    discountFlag?: number
    isFreeCourse?: number
    isBestSeller?: string
    type?: string
    level?: string
    category?: {
      name: string
      slug?: string
    }
    creatorUser?: {
      id: number
      firstName: string
      lastName: string
      image?: string
    }
    averageRating?: number
    numberOfRatings?: number
    courseDuration?: string
    lessonsCount?: number
    totalEnrollment?: number
  }
  layout?: 'grid' | 'list'
}

// Helper pour obtenir l'URL de l'image du cours
const getCourseImageUrl = (courseThumbnail: string | null | undefined) => {
  if (!courseThumbnail) {
    return '/api/images/course-thumbnails/placeholder.png'
  }
  return `/api/images/course-thumbnails/${courseThumbnail}`
}

export function CourseCard({ course, layout = 'grid' }: CourseCardProps) {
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

  if (layout === 'list') {
    return (
      <div className="course-box-2" style={{ position: 'relative', overflow: 'hidden' }}>
        {course.isBestSeller === '1' && (
          <div className="cr cr-top cr-right cr-purple" style={{ zIndex: 0 }}>
            Best Seller
          </div>
        )}
        <div className="course-image">
          <Link href={courseUrl}>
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
          <Link href={courseUrl} className="course-title">
            {course.title}
          </Link>
          <div className="course-subtitle d-none d-md-block">
            {course.shortDescription?.substring(0, 60)}...
          </div>
          <div className="course-meta">
            <div className="row">
              <div className="col-md-12">
                <span>
                  <i className="fas fa-closed-captioning"></i>
                  {course.category?.name || 'Non catégorisé'}
                </span>
                <span>
                  <i className="fa fa-level-up"></i>
                  {course.type === 'beginner'
                    ? 'Débutant'
                    : course.type === 'intermediate'
                    ? 'Intermédiaire'
                    : 'Avancé'}
                </span>
              </div>
            </div>
            <div className="row">
              <div className="col-md-12">
                <div className="floating-user d-inline-block">
                  {course.creatorUser && (
                    <img
                      src="/default-avatar.png"
                      width="30px"
                      alt={course.creatorUser.firstName}
                      title={`${course.creatorUser.firstName} ${course.creatorUser.lastName}`}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="course-price-rating">
          <div className="course-price">
            {course.isFreeCourse === 1 ? (
              <span className="current-price">Gratuit</span>
            ) : (
              <>
                {course.discountedPrice &&
                course.discountedPrice < course.price ? (
                  <>
                    <span className="current-price">
                      {course.discountedPrice.toFixed(2)} €
                    </span>
                    <span className="original-price">
                      {course.price.toFixed(2)} €
                    </span>
                  </>
                ) : (
                  <span className="current-price">
                    {course.price.toFixed(2)} €
                  </span>
                )}
              </>
            )}
          </div>
          <div className="rating">
            {course.rating && (
              <>
                {[1, 2, 3, 4, 5].map((star) => (
                  <i
                    key={star}
                    className={`fas fa-star ${
                      star <= Math.round(course.rating || 0) ? 'filled' : ''
                    }`}
                  ></i>
                ))}
                <span className="d-inline-block average-rating">
                  {Math.round(course.rating || 0)}
                </span>
              </>
            )}
          </div>
          <div className="rating-number">
            {course.totalRating || 0} avis
          </div>
        </div>
      </div>
    )
  }

  // Format du prix comme dans le PHP original (utilise currency() qui retourne $XX.XX)
  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`
  }

  // Utiliser courseThumbnail si disponible, sinon thumbnail
  const thumbnailUrl = getCourseImageUrl(course.courseThumbnail || course.thumbnail)

  return (
    <Link href={courseUrl} className="has-popover">
      <div className="course-box" style={{ position: 'relative' }}>
        {course.isBestSeller === '1' && (
          <div className="cr cr-top cr-right cr-purple">Best Seller</div>
        )}

        <div className="course-image">
          <img
            src={thumbnailUrl}
            alt={course.title}
            className="img-fluid"
            onError={(e) => {
              e.currentTarget.src = '/api/images/course-thumbnails/placeholder.png'
            }}
          />
        </div>

        <div className="course-details">
          <h5 className="title">
            {course.type === 'live' && (
              <span className="course-badge-class-live live">
                INSTRUCTOR-LED
              </span>
            )}
            {course.type === 'offline' && (
              <span className="course-badge-class-offline offline">HYBRID</span>
            )}
            {course.type === 'online' && (
              <span className="course-badge-class-online online">
                SELF-PACED
              </span>
            )}
            &nbsp;&nbsp;&nbsp;
            {course.title}
          </h5>

          <div className="rating">
            {course.averageRating !== undefined && (
              <>
                {[1, 2, 3, 4, 5].map((star) => (
                  <i
                    key={star}
                    className={`fas fa-star ${
                      star <= course.averageRating! ? 'filled' : ''
                    }`}
                  ></i>
                ))}
                <div className="d-inline-block">
                  <span className="text-dark ms-1 text-15px">
                    ({course.averageRating})
                  </span>
                  {course.numberOfRatings !== undefined && course.numberOfRatings > 0 && (
                    <span className="text-dark text-12px text-muted ms-2">
                      ({course.numberOfRatings} reviews)
                    </span>
                  )}
                </div>
              </>
            )}
          </div>

          {(course.courseDuration || course.lessonsCount !== undefined) && (
            <div className="d-flex text-dark">
              {course.courseDuration && (
                <div className="">
                  <i className="far fa-clock text-14px"></i>
                  <span className="text-muted text-12px">{course.courseDuration}</span>
                </div>
              )}
              {course.lessonsCount !== undefined && (
                <div className="ms-3">
                  <i className="far fa-list-alt text-14px"></i>
                  <span className="text-muted text-12px">{course.lessonsCount} lectures</span>
                </div>
              )}
            </div>
          )}

          {course.level && (
            <div className="row mt-3">
              <div className="col-6">
                <span className="badge badge-sub-warning text-11px">{course.level}</span>
              </div>
            </div>
          )}

          <hr className="divider-1" />

          <div className="d-block">
            <div className="floating-user d-inline-block">
              {course.creatorUser && (
                <img
                  src={course.creatorUser.image || '/default-avatar.png'}
                  width="30px"
                  alt={`${course.creatorUser.firstName} ${course.creatorUser.lastName}`}
                  title={`${course.creatorUser.firstName} ${course.creatorUser.lastName}`}
                />
              )}
            </div>

            {course.isFreeCourse === 1 ? (
              <p className="price text-right d-inline-block float-end">Free</p>
            ) : (
              <>
                {course.discountFlag === 1 && course.discountedPrice && course.discountedPrice < course.price ? (
                  <p className="price text-right d-inline-block float-end">
                    <small>{formatPrice(course.price)}</small>
                    {formatPrice(course.discountedPrice)}
                  </p>
                ) : (
                  <p className="price text-right d-inline-block float-end">
                    {formatPrice(course.price)}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
