'use client'

// Client Component pour la page des cours avec filtres

import { useState, useTransition } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { CourseCard } from './course-card'
import { CourseFilters } from './course-filters'

interface CoursesPageClientProps {
  courses: any[]
  total: number
  categories: any[]
  currentFilters: {
    query?: string
    category?: string
    price?: string
    level?: string
    language?: string
    rating?: string
    sort_by?: string
    page?: string
  }
}

export function CoursesPageClient({
  courses,
  total,
  categories,
  currentFilters,
}: CoursesPageClientProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()
  const [layout, setLayout] = useState<'grid' | 'list'>('grid')

  const [filters, setFilters] = useState({
    query: currentFilters.query || '',
    category: currentFilters.category || 'all',
    price: currentFilters.price || 'all',
    level: currentFilters.level || 'all',
    language: currentFilters.language || 'all',
    rating: currentFilters.rating || 'all',
    sort_by: currentFilters.sort_by || 'newest',
  })

  function handleFilterChange(newFilters: Partial<typeof filters>) {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)

    // Construire l'URL avec les nouveaux filtres
    const params = new URLSearchParams()
    if (updatedFilters.query) params.set('query', updatedFilters.query)
    if (updatedFilters.category !== 'all')
      params.set('category', updatedFilters.category)
    if (updatedFilters.price !== 'all')
      params.set('price', updatedFilters.price)
    if (updatedFilters.level !== 'all')
      params.set('level', updatedFilters.level)
    if (updatedFilters.language !== 'all')
      params.set('language', updatedFilters.language)
    if (updatedFilters.rating !== 'all')
      params.set('rating', updatedFilters.rating)
    if (updatedFilters.sort_by !== 'newest')
      params.set('sort_by', updatedFilters.sort_by)

    startTransition(() => {
      router.push(`/courses?${params.toString()}`)
    })
  }

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    handleFilterChange({ query: filters.query })
  }

  const totalPages = Math.ceil(total / 12)
  const currentPage = parseInt(currentFilters.page || '1')

  return (
    <section className="category-course-list-area">
      <div className="container">
        <div className="row">
          {/* Sidebar avec filtres */}
          <div className="col-lg-3">
            <CourseFilters
              categories={categories}
              filters={filters}
              onFilterChange={handleFilterChange}
            />
          </div>

          {/* Liste des cours */}
          <div className="col-lg-9">
            {/* Barre de recherche et options */}
            <div className="row mb-4">
              <div className="col-md-8">
                <form onSubmit={handleSearch} className="input-group">
                  <input
                    type="text"
                    name="query"
                    className="form-control"
                    placeholder="Rechercher des cours..."
                    value={filters.query}
                    onChange={(e) =>
                      setFilters({ ...filters, query: e.target.value })
                    }
                  />
                  <button className="btn btn-primary" type="submit">
                    <i className="fas fa-search"></i>
                  </button>
                </form>
              </div>
              <div className="col-md-4 text-end">
                <div className="btn-group" role="group">
                  <button
                    type="button"
                    className={`btn btn-outline-secondary ${
                      layout === 'grid' ? 'active' : ''
                    }`}
                    onClick={() => setLayout('grid')}
                  >
                    <i className="fas fa-th"></i>
                  </button>
                  <button
                    type="button"
                    className={`btn btn-outline-secondary ${
                      layout === 'list' ? 'active' : ''
                    }`}
                    onClick={() => setLayout('list')}
                  >
                    <i className="fas fa-list"></i>
                  </button>
                </div>
                <select
                  className="form-select ms-2 d-inline-block"
                  style={{ width: 'auto' }}
                  value={filters.sort_by}
                  onChange={(e) =>
                    handleFilterChange({ sort_by: e.target.value })
                  }
                >
                  <option value="newest">Plus récents</option>
                  <option value="popularity">Plus populaires</option>
                  <option value="price_low">Prix croissant</option>
                  <option value="price_high">Prix décroissant</option>
                </select>
              </div>
            </div>

            {/* Résultats */}
            <div className="mb-3">
              <p className="text-muted">
                {total} cours trouvé{total > 1 ? 's' : ''}
              </p>
            </div>

            {/* Liste des cours */}
            {isPending && (
              <div className="text-center py-5">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Chargement...</span>
                </div>
              </div>
            )}

            {!isPending && (
              <>
                {layout === 'grid' ? (
                  <div className="row">
                    {courses.map((course) => (
                      <div key={course.id} className="col-md-6 col-lg-4 mb-4">
                        <CourseCard course={course} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="course-list">
                    {courses.map((course) => (
                      <li key={course.id}>
                        <CourseCard course={course} layout="list" />
                      </li>
                    ))}
                  </ul>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <nav aria-label="Pagination">
                    <ul className="pagination justify-content-center">
                      {currentPage > 1 && (
                        <li className="page-item">
                          <a
                            className="page-link"
                            href={`/courses?${new URLSearchParams({
                              ...currentFilters,
                              page: String(currentPage - 1),
                            }).toString()}`}
                          >
                            Précédent
                          </a>
                        </li>
                      )}

                      {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .filter(
                          (page) =>
                            page === 1 ||
                            page === totalPages ||
                            (page >= currentPage - 2 && page <= currentPage + 2)
                        )
                        .map((page, index, array) => (
                          <li key={page} className="page-item">
                            {index > 0 && array[index - 1] !== page - 1 && (
                              <span className="page-link">...</span>
                            )}
                            <a
                              className={`page-link ${
                                page === currentPage ? 'active' : ''
                              }`}
                              href={`/courses?${new URLSearchParams({
                                ...currentFilters,
                                page: String(page),
                              }).toString()}`}
                            >
                              {page}
                            </a>
                          </li>
                        ))}

                      {currentPage < totalPages && (
                        <li className="page-item">
                          <a
                            className="page-link"
                            href={`/courses?${new URLSearchParams({
                              ...currentFilters,
                              page: String(currentPage + 1),
                            }).toString()}`}
                          >
                            Suivant
                          </a>
                        </li>
                      )}
                    </ul>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
