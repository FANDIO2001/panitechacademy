'use client'

// Formulaire de réinitialisation de mot de passe

import { useState } from 'react'
import { forgotPasswordAction } from '@/features/auth/actions/forgot-password'
import Link from 'next/link'

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await forgotPasswordAction(email)

      if (!result.success) {
        setError(result.error)
        setLoading(false)
        return
      }

      setSuccess(true)
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue')
      setLoading(false)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="text-center py-8">
        <div className="mb-4">
          <i className="fas fa-check-circle text-green-500 text-5xl"></i>
        </div>
        <h2 className="text-2xl font-bold mb-2">Email envoyé !</h2>
        <p className="text-gray-600 mb-4">
          Si cet email existe dans notre système, vous recevrez un lien de
          réinitialisation.
        </p>
        <Link href="/login" className="btn radius-10">
          Retour à la connexion
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="email" className="block mb-2 text-sm font-medium">
          Email
        </label>
        <div className="input-group">
          <span className="input-group-text bg-white">
            <i className="fas fa-envelope"></i>
          </span>
          <input
            type="email"
            id="email"
            className="form-control"
            placeholder="Entrez votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>
      </div>

      {error && (
        <div className="alert alert-danger mt-3" role="alert">
          {error}
        </div>
      )}

      <div className="form-group">
        <button
          type="submit"
          className="btn radius-10 mt-4 w-100"
          disabled={loading}
        >
          {loading ? 'Envoi...' : 'Envoyer le lien de réinitialisation'}
        </button>
      </div>

      <div className="form-group mt-4 mb-0 text-center">
        <Link href="/login" className="text-15px fw-700 text-primary">
          Retour à la connexion
        </Link>
      </div>
    </form>
  )
}
