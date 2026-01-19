'use client'

// Client Component pour Mes Cours Instructeur

import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface InstructorCoursesClientProps {
  courses: any[]
  counts: {
    active: number
    pending: number
    draft: number
  }
  currentType: 'active' | 'pending' | 'draft'
}

export function InstructorCoursesClient({
  courses,
  counts,
  currentType,
}: InstructorCoursesClientProps) {
  const router = useRouter()

  function handleTypeChange(type: 'active' | 'pending' | 'draft') {
    router.push(`/dashboard/instructor/my-courses?type=${type}`)
  }

  return (
    <div className="user-dashboard-content">
      <div className="bg-white p-4 radius-10">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">Mes cours</h2>
          <Link href="/dashboard/instructor/create-course" className="btn btn-primary">
            <i className="fas fa-plus"></i> Créer un cours
          </Link>
        </div>

        {/* Onglets */}
        <ul className="nav nav-tabs mb-4">
          <li className="nav-item">
            <button
              className={`nav-link ${currentType === 'active' ? 'active' : ''}`}
              onClick={() => handleTypeChange('active')}
            >
              Cours actifs ({counts.active})
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${currentType === 'pending' ? 'active' : ''}`}
              onClick={() => handleTypeChange('pending')}
            >
              En attente ({counts.pending})
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${currentType === 'draft' ? 'active' : ''}`}
              onClick={() => handleTypeChange('draft')}
            >
              Brouillons ({counts.draft})
            </button>
          </li>
        </ul>

        {/* Liste des cours */}
        {courses.length === 0 ? (
          <div className="text-center py-5">
            <i className="fas fa-book text-muted" style={{ fontSize: '64px' }}></i>
            <p className="text-muted mt-3">
              {currentType === 'active'
                ? 'Aucun cours actif pour le moment.'
                : currentType === 'pending'
                ? 'Aucun cours en attente.'
                : 'Aucun brouillon.'}
            </p>
            <Link href="/dashboard/instructor/create-course" className="btn btn-primary mt-3">
              Créer votre premier cours
            </Link>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Titre</th>
                  <th>Catégorie</th>
                  <th>Inscriptions</th>
                  <th>Prix</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course.id}>
                    <td>
                      <img
                        src={
                          course.thumbnail ||
                          '/uploads/course_thumbnails/placeholder.png'
                        }
                        alt={course.title}
                        style={{ width: '60px', height: '40px', objectFit: 'cover' }}
                        onError={(e) => {
                          e.currentTarget.src =
                            '/uploads/course_thumbnails/placeholder.png'
                        }}
                      />
                    </td>
                    <td>
                      <Link
                        href={`/dashboard/instructor/courses/${course.id}/edit`}
                      >
                        {course.title}
                      </Link>
                    </td>
                    <td>{course.category?.name || 'Non catégorisé'}</td>
                    <td>{course._count?.enrol || 0}</td>
                    <td>
                      {course.isFreeCourse === 1
                        ? 'Gratuit'
                        : `${course.price?.toFixed(2) || 0} €`}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          course.status === 'active'
                            ? 'bg-success'
                            : course.status === 'pending'
                            ? 'bg-warning'
                            : 'bg-secondary'
                        }`}
                      >
                        {course.status === 'active'
                          ? 'Actif'
                          : course.status === 'pending'
                          ? 'En attente'
                          : 'Brouillon'}
                      </span>
                    </td>
                    <td>
                      <div className="btn-group">
                        <Link
                          href={`/dashboard/instructor/courses/${course.id}/edit`}
                          className="btn btn-sm btn-primary"
                        >
                          <i className="fas fa-edit"></i>
                        </Link>
                        <Link
                          href={`/course/${course.title
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, '-')
                            .replace(/(^-|-$)/g, '')}/${course.id}`}
                          className="btn btn-sm btn-info"
                          target="_blank"
                        >
                          <i className="fas fa-eye"></i>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
