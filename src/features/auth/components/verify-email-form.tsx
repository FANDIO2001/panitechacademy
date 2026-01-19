'use client'

// Formulaire de vérification email

import { useState, useSearchParams } from 'next/navigation'
import { verifyEmailAction } from '@/features/auth/actions/verify-email'
import { useRouter } from 'next/navigation'

export function VerifyEmailForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const code = searchParams.get('code')
  
  const [verificationCode, setVerificationCode] = useState(code || '')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!verificationCode) {
      setError('Code de vérification requis')
      setLoading(false)
      return
    }

    try {
      const result = await verifyEmailAction(verificationCode)

      if (!result.success) {
        setError(result.error)
        setLoading(false)
        return
      }

      setSuccess(true)
      setTimeout(() => {
        router.push('/login?verified=true')
      }, 2000)
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue')
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="text-center py-8">
        <div className="mb-4">
          <i className="fas fa-check-circle text-green-500 text-5xl"></i>
        </div>
        <h2 className="text-2xl font-bold mb-2">Email vérifié !</h2>
        <p className="text-gray-600">Redirection vers la page de connexion...</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="verification-code" className="block mb-2 text-sm font-medium">
          Code de vérification
        </label>
        <div className="input-group">
          <span className="input-group-text bg-white">
            <i className="fas fa-key"></i>
          </span>
          <input
            type="text"
            id="verification-code"
            className="form-control"
            placeholder="Entrez le code de vérification"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value)}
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
          {loading ? 'Vérification...' : 'Vérifier'}
        </button>
      </div>

      <div className="form-group mt-4 mb-0 text-center">
        <a href="/login" className="text-15px fw-700 text-primary">
          Retour à la connexion
        </a>
      </div>
    </form>
  )
}
