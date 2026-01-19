'use client'

// Formulaire de connexion - Respecte le design original

import { useState } from 'react'
import Link from 'next/link'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { loginAction } from '@/features/auth/actions/login'

export function LoginForm() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null)

  // Gestion de la connexion avec credentials
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    try {
      // Vérifier reCAPTCHA si activé
      // TODO: Implémenter reCAPTCHA
      
      // Appeler NextAuth signIn avec credentials
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError(result.error === 'CredentialsSignin' ? 'Email ou mot de passe incorrect' : result.error)
        setLoading(false)
        return
      }

      if (result?.ok) {
        // Récupérer les informations utilisateur pour déterminer la redirection
        const loginResult = await loginAction({ email, password })
        
        if (loginResult.success) {
          router.push(loginResult.data.redirectUrl)
          router.refresh()
        } else {
          // Si NextAuth a réussi mais loginAction échoue, rediriger quand même
          router.push('/dashboard/student')
          router.refresh()
        }
      }
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  // Gestion de la connexion Google
  async function handleGoogleLogin() {
    setLoading(true)
    await signIn('google', { callbackUrl: '/' })
  }

  // Gestion de la connexion Facebook
  async function handleFacebookLogin() {
    setLoading(true)
    await signIn('facebook', { callbackUrl: '/' })
  }

  return (
    <>
      {/* Boutons OAuth */}
      <div className="row btn-login mb-4">
        <div className="col-md-6 mb-2 md:mb-0">
          <div className="google-btn" onClick={handleGoogleLogin}>
            <div className="google-icon-wrapper">
              <img
                className="google-icon"
                src="/assets/image/google_logo.svg"
                alt="Google"
                onError={(e) => {
                  // Fallback si l'image n'existe pas
                  e.currentTarget.style.display = 'none'
                }}
              />
            </div>
            <p className="btn-text">
              <b>Log in with Google</b>
            </p>
          </div>
        </div>
        <div className="col-md-6">
          {process.env.NEXT_PUBLIC_FACEBOOK_APP_ID && (
            <div className="facebook-login-btn">
              <button
                onClick={handleFacebookLogin}
                className="btn w-100"
                style={{
                  background: '#1877F2',
                  borderColor: '#1877F2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
                disabled={loading}
              >
                <i className="fab fa-facebook-f"></i>
                <span>Log in with Facebook</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Formulaire de connexion */}
      <form onSubmit={handleSubmit} id="sign_up">
        <div className="form-group">
          <label htmlFor="login-email" className="block mb-2 text-sm font-medium">
            Email
          </label>
          <div className="input-group">
            <span className="input-group-text bg-white">
              <i className="fas fa-envelope"></i>
            </span>
            <input
              type="email"
              name="email"
              id="login-email"
              className="form-control"
              placeholder="Email"
              required
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="login-password" className="block mb-2 text-sm font-medium">
            Mot de passe
          </label>
          <div className="input-group">
            <span className="input-group-text bg-white">
              <i className="fas fa-key"></i>
            </span>
            <input
              type="password"
              name="password"
              id="login-password"
              className="form-control"
              placeholder="Mot de passe"
              required
              disabled={loading}
            />
          </div>
          <Link
            href="/forgot-password"
            className="text-muted text-12px fw-500 float-end mt-2 block text-right"
          >
            Mot de passe oublié ?
          </Link>
        </div>

        {/* reCAPTCHA - TODO: Implémenter */}
        {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
          <div className="form-group mt-4 mb-0">
            <div
              className="g-recaptcha"
              data-sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
            ></div>
          </div>
        )}

        {/* Message d'erreur */}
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
            {loading ? 'Connexion...' : 'Connexion'}
          </button>
        </div>

        <div className="form-group mt-4 mb-0 text-center">
          Vous n&apos;avez pas de compte ?{' '}
          <a href="/signup" className="text-15px fw-700 text-primary">
            Inscrivez-vous
          </a>
        </div>
      </form>
    </>
  )
}
