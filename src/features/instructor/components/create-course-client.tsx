'use client'

// Client Component pour Créer un Cours

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createCourseAction } from '@/features/instructor/actions/create-course'

interface CreateCourseClientProps {
  categories: any[]
}

export function CreateCourseClient({ categories }: CreateCourseClientProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    title: '',
    shortDescription: '',
    description: '',
    categoryId: '',
    subCategoryId: '',
    price: '',
    discountedPrice: '',
    isFreeCourse: false,
    level: 'beginner',
    language: 'french',
    outcomes: '',
    requirements: '',
    metaKeywords: '',
    metaDescription: '',
  })

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Parser les outcomes et requirements (format JSON array)
      const outcomesArray = formData.outcomes
        .split('\n')
        .filter((item) => item.trim())
      const requirementsArray = formData.requirements
        .split('\n')
        .filter((item) => item.trim())

      const courseData = {
        ...formData,
        categoryId: formData.categoryId ? parseInt(formData.categoryId) : null,
        subCategoryId: formData.subCategoryId
          ? parseInt(formData.subCategoryId)
          : null,
        price: formData.price ? parseFloat(formData.price) : 0,
        discountedPrice: formData.discountedPrice
          ? parseFloat(formData.discountedPrice)
          : null,
        outcomes: JSON.stringify(outcomesArray),
        requirements: JSON.stringify(requirementsArray),
      }

      const result = await createCourseAction(courseData as any)

      if (result.success && result.data?.courseId) {
        router.push(
          `/dashboard/instructor/courses/${result.data.courseId}/edit`
        )
      } else {
        setError(result.error || 'Une erreur est survenue')
      }
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  const selectedCategory = categories.find(
    (c) => c.id === parseInt(formData.categoryId)
  )
  const subCategories = selectedCategory?.subCategories || []

  return (
    <div className="user-dashboard-content">
      <div className="bg-white p-4 radius-10">
        <h2 className="mb-4">Créer un nouveau cours</h2>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-12 mb-3">
              <label htmlFor="title" className="form-label">
                Titre du cours *
              </label>
              <input
                type="text"
                id="title"
                className="form-control"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>

            <div className="col-md-12 mb-3">
              <label htmlFor="shortDescription" className="form-label">
                Description courte *
              </label>
              <textarea
                id="shortDescription"
                className="form-control"
                rows={3}
                required
                value={formData.shortDescription}
                onChange={(e) =>
                  setFormData({ ...formData, shortDescription: e.target.value })
                }
              />
            </div>

            <div className="col-md-12 mb-3">
              <label htmlFor="description" className="form-label">
                Description complète *
              </label>
              <textarea
                id="description"
                className="form-control"
                rows={8}
                required
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="categoryId" className="form-label">
                Catégorie *
              </label>
              <select
                id="categoryId"
                className="form-select"
                required
                value={formData.categoryId}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    categoryId: e.target.value,
                    subCategoryId: '',
                  })
                }
              >
                <option value="">Sélectionner une catégorie</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="subCategoryId" className="form-label">
                Sous-catégorie
              </label>
              <select
                id="subCategoryId"
                className="form-select"
                value={formData.subCategoryId}
                onChange={(e) =>
                  setFormData({ ...formData, subCategoryId: e.target.value })
                }
                disabled={!formData.categoryId}
              >
                <option value="">Sélectionner une sous-catégorie</option>
                {subCategories.map((subCategory: any) => (
                  <option key={subCategory.id} value={subCategory.id}>
                    {subCategory.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="level" className="form-label">
                Niveau *
              </label>
              <select
                id="level"
                className="form-select"
                required
                value={formData.level}
                onChange={(e) =>
                  setFormData({ ...formData, level: e.target.value })
                }
              >
                <option value="beginner">Débutant</option>
                <option value="intermediate">Intermédiaire</option>
                <option value="advanced">Avancé</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="language" className="form-label">
                Langue *
              </label>
              <select
                id="language"
                className="form-select"
                required
                value={formData.language}
                onChange={(e) =>
                  setFormData({ ...formData, language: e.target.value })
                }
              >
                <option value="french">Français</option>
                <option value="english">Anglais</option>
                <option value="spanish">Espagnol</option>
              </select>
            </div>

            <div className="col-md-12 mb-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="isFreeCourse"
                  checked={formData.isFreeCourse}
                  onChange={(e) =>
                    setFormData({ ...formData, isFreeCourse: e.target.checked })
                  }
                />
                <label className="form-check-label" htmlFor="isFreeCourse">
                  Cours gratuit
                </label>
              </div>
            </div>

            {!formData.isFreeCourse && (
              <>
                <div className="col-md-6 mb-3">
                  <label htmlFor="price" className="form-label">
                    Prix (€) *
                  </label>
                  <input
                    type="number"
                    id="price"
                    className="form-control"
                    step="0.01"
                    min="0"
                    required={!formData.isFreeCourse}
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="discountedPrice" className="form-label">
                    Prix réduit (€)
                  </label>
                  <input
                    type="number"
                    id="discountedPrice"
                    className="form-control"
                    step="0.01"
                    min="0"
                    value={formData.discountedPrice}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        discountedPrice: e.target.value,
                      })
                    }
                  />
                </div>
              </>
            )}

            <div className="col-md-12 mb-3">
              <label htmlFor="outcomes" className="form-label">
                Ce que vous apprendrez (une par ligne)
              </label>
              <textarea
                id="outcomes"
                className="form-control"
                rows={5}
                placeholder="Exemple:&#10;Maîtriser les bases de React&#10;Créer des composants réutilisables"
                value={formData.outcomes}
                onChange={(e) =>
                  setFormData({ ...formData, outcomes: e.target.value })
                }
              />
            </div>

            <div className="col-md-12 mb-3">
              <label htmlFor="requirements" className="form-label">
                Prérequis (une par ligne)
              </label>
              <textarea
                id="requirements"
                className="form-control"
                rows={5}
                placeholder="Exemple:&#10;Connaissances de base en JavaScript&#10;Avoir installé Node.js"
                value={formData.requirements}
                onChange={(e) =>
                  setFormData({ ...formData, requirements: e.target.value })
                }
              />
            </div>

            <div className="col-md-12 mb-3">
              <label htmlFor="metaKeywords" className="form-label">
                Mots-clés SEO (séparés par des virgules)
              </label>
              <input
                type="text"
                id="metaKeywords"
                className="form-control"
                value={formData.metaKeywords}
                onChange={(e) =>
                  setFormData({ ...formData, metaKeywords: e.target.value })
                }
              />
            </div>

            <div className="col-md-12 mb-3">
              <label htmlFor="metaDescription" className="form-label">
                Description SEO
              </label>
              <textarea
                id="metaDescription"
                className="form-control"
                rows={3}
                value={formData.metaDescription}
                onChange={(e) =>
                  setFormData({ ...formData, metaDescription: e.target.value })
                }
              />
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => router.back()}
            >
              Annuler
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Création...' : 'Créer le cours'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
