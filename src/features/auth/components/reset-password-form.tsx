'use client'

// Formulaire de réinitialisation de mot de passe avec token

import { useState } from 'react'
import { resetPasswordAction } from '@/features/auth/actions/forgot-password'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export function ResetPasswordForm({ token }: { token?: string }) {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')

    if (!token) {
      setError('Token manquant')
      return
    }

    if (password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères')
      return
    }

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas')
      return
    }

    setLoading(true)

    try {
      const result = await resetPasswordAction(token, password)

      if (!result.success) {
        setError(result.error)
        setLoading(false)
        return
      }

      setSuccess(true)
      setTimeout(() => {
        router.push('/login?password_reset=true')
      }, 2000)
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue')
      setLoading(false)
    }
  }

  if (!token) {
    return (
      <div className="text-center py-8">
        <div className="mb-4">
          <i className="fas fa-exclamation-triangle text-yellow-500 text-5xl"></i>
        </div>
        <h2 className="text-2xl font-bold mb-2">Token manquant</h2>
        <p className="text-gray-600 mb-4">
          Le lien de réinitialisation est invalide.
        </p>
        <Link href="/forgot-password" className="btn radius-10">
          Demander un nouveau lien
        </Link>
      </div>
    )
  }

  if (success) {
    return (
      <div className="text-center py-8">
        <div className="mb-4">
          <i className="fas fa-check-circle text-green-500 text-5xl"></i>
        </div>
        <h2 className="text-2xl font-bold mb-2">Mot de passe réinitialisé !</h2>
        <p className="text-gray-600">Redirection vers la page de connexion...</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="password" className="block mb-2 text-sm font-medium">
          Nouveau mot de passe
        </label>
        <div className="input-group">
          <span className="input-group-text bg-white">
            <i className="fas fa-key"></i>
          </span>
          <input
            type="password"
            id="password"
            className="form-control"
            placeholder="Nouveau mot de passe (min. 8 caractères)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            disabled={loading}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="confirm-password" className="block mb-2 text-sm font-medium">
          Confirmer le mot de passe
        </label>
        <div className="input-group">
          <span className="input-group-text bg-white">
            <i className="fas fa-key"></i>
          </span>
          <input
            type="password"
            id="confirm-password"
            className="form-control"
            placeholder="Confirmer le mot de passe"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            minLength={8}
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
          {loading ? 'Réinitialisation...' : 'Réinitialiser le mot de passe'}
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
