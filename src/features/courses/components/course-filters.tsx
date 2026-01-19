'use client'

// Composant de filtres pour les cours

interface CourseFiltersProps {
  categories: any[]
  filters: {
    category: string
    price: string
    level: string
    language: string
    rating: string
  }
  onFilterChange: (filters: Partial<CourseFiltersProps['filters']>) => void
}

export function CourseFilters({
  categories,
  filters,
  onFilterChange,
}: CourseFiltersProps) {
  const levels = ['beginner', 'intermediate', 'advanced', 'all']
  const languages = ['french', 'english', 'spanish', 'all']
  const ratings = [5, 4, 3, 2, 1, 'all']

  return (
    <div className="course-filters bg-white p-4 radius-10">
      <h4 className="mb-4">Filtres</h4>

      {/* Catégories */}
      <div className="filter-group mb-4">
        <h5 className="filter-title">Catégories</h5>
        <div className="form-check">
          <input
            className="form-check-input categories"
            type="radio"
            name="category"
            id="category-all"
            value="all"
            checked={filters.category === 'all'}
            onChange={(e) => onFilterChange({ category: e.target.value })}
          />
          <label className="form-check-label" htmlFor="category-all">
            Toutes
          </label>
        </div>
        {categories.map((category) => (
          <div key={category.id} className="form-check">
            <input
              className="form-check-input categories"
              type="radio"
              name="category"
              id={`category-${category.id}`}
              value={String(category.id)}
              checked={filters.category === String(category.id)}
              onChange={(e) => onFilterChange({ category: e.target.value })}
            />
            <label
              className="form-check-label"
              htmlFor={`category-${category.id}`}
            >
              {category.name}
            </label>
          </div>
        ))}
      </div>

      {/* Prix */}
      <div className="filter-group mb-4">
        <h5 className="filter-title">Prix</h5>
        <div className="form-check">
          <input
            className="form-check-input prices"
            type="radio"
            name="price"
            id="price-all"
            value="all"
            checked={filters.price === 'all'}
            onChange={(e) => onFilterChange({ price: e.target.value })}
          />
          <label className="form-check-label" htmlFor="price-all">
            Tous
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input prices"
            type="radio"
            name="price"
            id="price-free"
            value="free"
            checked={filters.price === 'free'}
            onChange={(e) => onFilterChange({ price: e.target.value })}
          />
          <label className="form-check-label" htmlFor="price-free">
            Gratuits
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input prices"
            type="radio"
            name="price"
            id="price-paid"
            value="paid"
            checked={filters.price === 'paid'}
            onChange={(e) => onFilterChange({ price: e.target.value })}
          />
          <label className="form-check-label" htmlFor="price-paid">
            Payants
          </label>
        </div>
      </div>

      {/* Niveau */}
      <div className="filter-group mb-4">
        <h5 className="filter-title">Niveau</h5>
        {levels.map((level) => (
          <div key={level} className="form-check">
            <input
              className="form-check-input level"
              type="radio"
              name="level"
              id={`level-${level}`}
              value={level}
              checked={filters.level === level}
              onChange={(e) => onFilterChange({ level: e.target.value })}
            />
            <label className="form-check-label" htmlFor={`level-${level}`}>
              {level === 'all'
                ? 'Tous'
                : level === 'beginner'
                ? 'Débutant'
                : level === 'intermediate'
                ? 'Intermédiaire'
                : 'Avancé'}
            </label>
          </div>
        ))}
      </div>

      {/* Langue */}
      <div className="filter-group mb-4">
        <h5 className="filter-title">Langue</h5>
        {languages.map((language) => (
          <div key={language} className="form-check">
            <input
              className="form-check-input languages"
              type="radio"
              name="language"
              id={`language-${language}`}
              value={language}
              checked={filters.language === language}
              onChange={(e) => onFilterChange({ language: e.target.value })}
            />
            <label
              className="form-check-label"
              htmlFor={`language-${language}`}
            >
              {language === 'all'
                ? 'Toutes'
                : language === 'french'
                ? 'Français'
                : language === 'english'
                ? 'Anglais'
                : 'Espagnol'}
            </label>
          </div>
        ))}
      </div>

      {/* Note */}
      <div className="filter-group mb-4">
        <h5 className="filter-title">Note</h5>
        {ratings.map((rating) => (
          <div key={rating} className="form-check">
            <input
              className="form-check-input ratings"
              type="radio"
              name="rating"
              id={`rating-${rating}`}
              value={String(rating)}
              checked={filters.rating === String(rating)}
              onChange={(e) => onFilterChange({ rating: e.target.value })}
            />
            <label className="form-check-label" htmlFor={`rating-${rating}`}>
              {rating === 'all' ? (
                'Toutes'
              ) : (
                <>
                  {Array.from({ length: 5 }, (_, i) => (
                    <i
                      key={i}
                      className={`fas fa-star ${
                        i < rating ? 'filled' : ''
                      }`}
                    ></i>
                  ))}
                  &nbsp;{rating} étoiles et plus
                </>
              )}
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}
