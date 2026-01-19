'use client'

// Client Component pour le Profil Étudiant

import { useState } from 'react'
import { updateProfileAction } from '@/features/student/actions/update-profile'

interface StudentProfileClientProps {
  user: any
}

export function StudentProfileClient({ user: initialUser }: StudentProfileClientProps) {
  const [user, setUser] = useState(initialUser)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    email: user.email || '',
    phone: user.phone || '',
    biography: user.biography || '',
  })

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      const result = await updateProfileAction(formData)
      if (result.success) {
        setSuccess(true)
        setUser({ ...user, ...formData })
        setTimeout(() => setSuccess(false), 3000)
      } else {
        setError(result.error)
      }
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="user-dashboard-content">
      <div className="bg-white p-4 radius-10">
        <h2 className="mb-4">Mon profil</h2>

        {success && (
          <div className="alert alert-success" role="alert">
            Profil mis à jour avec succès !
          </div>
        )}

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="firstName" className="form-label">
                Prénom *
              </label>
              <input
                type="text"
                id="firstName"
                className="form-control"
                required
                value={formData.firstName}
                onChange={(e) =>
                  setFormData({ ...formData, firstName: e.target.value })
                }
              />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="lastName" className="form-label">
                Nom *
              </label>
              <input
                type="text"
                id="lastName"
                className="form-control"
                required
                value={formData.lastName}
                onChange={(e) =>
                  setFormData({ ...formData, lastName: e.target.value })
                }
              />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="email" className="form-label">
                Email *
              </label>
              <input
                type="email"
                id="email"
                className="form-control"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="phone" className="form-label">
                Téléphone
              </label>
              <input
                type="tel"
                id="phone"
                className="form-control"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>

            <div className="col-md-12 mb-3">
              <label htmlFor="biography" className="form-label">
                Biographie
              </label>
              <textarea
                id="biography"
                className="form-control"
                rows={5}
                value={formData.biography}
                onChange={(e) =>
                  setFormData({ ...formData, biography: e.target.value })
                }
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
          </button>
        </form>
      </div>
    </div>
  )
}
