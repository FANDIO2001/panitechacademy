'use client'

// Formulaire d'inscription - Respecte le design original

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { signupAction } from '@/features/auth/actions/signup'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signupSchema, type SignupFormData } from '@/types/forms'

export function SignupForm() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showInstructorFields, setShowInstructorFields] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  })

  // Gestion de l'inscription
  async function onSubmit(data: SignupFormData) {
    setError('')
    setLoading(true)

    try {
      const result = await signupAction(data)

      if (!result.success) {
        setError(result.error)
        setLoading(false)
        return
      }

      // Après inscription réussie, connecter automatiquement
      const signInResult = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false,
      })

      if (signInResult?.ok) {
        router.push('/verify-email')
        router.refresh()
      } else {
        router.push('/login?registered=true')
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
      <div className="row mb-4">
        <div className="col-md-6 mb-2 md:mb-0">
          <div className="google-btn" onClick={handleGoogleLogin}>
            <div className="google-icon-wrapper">
              <img
                className="google-icon"
                src="/assets/image/google_logo.svg"
                alt="Google"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            </div>
            <p className="btn-text">
              <b>Login with Google</b>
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
                <span>Login with Facebook</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Formulaire d'inscription */}
      <form onSubmit={handleSubmit(onSubmit)} id="sign_up">
        <div className="form-group">
          <label htmlFor="first_name" className="block mb-2 text-sm font-medium">
            Prénom
          </label>
          <div className="input-group">
            <span className="input-group-text bg-white">
              <i className="fas fa-user"></i>
            </span>
            <input
              type="text"
              id="first_name"
              className="form-control"
              placeholder="Prénom"
              {...register('firstName')}
              disabled={loading}
            />
          </div>
          {errors.firstName && (
            <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="last_name" className="block mb-2 text-sm font-medium">
            Nom
          </label>
          <div className="input-group">
            <span className="input-group-text bg-white">
              <i className="fas fa-user"></i>
            </span>
            <input
              type="text"
              id="last_name"
              className="form-control"
              placeholder="Nom"
              {...register('lastName')}
              disabled={loading}
            />
          </div>
          {errors.lastName && (
            <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="registration-email" className="block mb-2 text-sm font-medium">
            Email
          </label>
          <div className="input-group">
            <span className="input-group-text bg-white">
              <i className="fas fa-envelope"></i>
            </span>
            <input
              type="email"
              id="registration-email"
              className="form-control"
              placeholder="Email"
              {...register('email')}
              disabled={loading}
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="mobile" className="block mb-2 text-sm font-medium">
            Numéro de téléphone
          </label>
          <div className="form-control">
            <input
              type="text"
              id="mobile"
              className="w-full border-none text-sm"
              placeholder="Numéro de téléphone"
              {...register('mobile')}
              disabled={loading}
            />
          </div>
          {errors.mobile && (
            <p className="text-red-500 text-xs mt-1">{errors.mobile.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="registration-password" className="block mb-2 text-sm font-medium">
            Mot de passe
          </label>
          <div className="input-group">
            <span className="input-group-text bg-white">
              <i className="fas fa-key"></i>
            </span>
            <input
              type="password"
              id="registration-password"
              className="form-control"
              placeholder="Mot de passe"
              {...register('password')}
              disabled={loading}
            />
          </div>
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
          )}
        </div>

        {/* Option pour devenir instructeur */}
        {process.env.NEXT_PUBLIC_ALLOW_INSTRUCTOR === 'true' && (
          <>
            <div className="form-group mt-3 mb-2">
              <input
                id="instructor"
                type="checkbox"
                onChange={(e) => setShowInstructorFields(e.target.checked)}
                disabled={loading}
              />
              <label htmlFor="instructor" className="ml-2">
                Postuler pour devenir instructeur
              </label>
            </div>

            {showInstructorFields && (
              <div id="become-instructor-fields" className="mt-3">
                <div className="form-group">
                  <label htmlFor="document" className="block mb-2 text-sm font-medium">
                    Document <small>(doc, docs, pdf, txt, png, jpg, jpeg)</small>
                  </label>
                  <input
                    type="file"
                    id="document"
                    className="form-control"
                    accept=".doc,.docx,.pdf,.txt,.png,.jpg,.jpeg"
                    disabled={loading}
                  />
                  <small className="text-gray-600">
                    Fournissez des documents sur vos qualifications
                  </small>
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="block mb-2 text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    className="form-control"
                    rows={4}
                    disabled={loading}
                  ></textarea>
                </div>
              </div>
            )}
          </>
        )}

        {/* Consentement SMS et conditions */}
        <div className="form-group mt-3">
          <label className="text-dark cursor-pointer flex items-start">
            <input
              type="checkbox"
              required
              className="mt-1 mr-2"
              disabled={loading}
            />
            <span className="text-sm">
              En cochant cette case, vous donnez votre consentement à PaniTechAcademy
              pour envoyer des SMS. Vous pouvez recevoir jusqu&apos;à 1 message par semaine.
              Pour l&apos;aide, envoyez-nous un SMS au 202-790-2928. Pour vous désabonner,
              envoyez STOP. Les tarifs de messages et de données standards peuvent s&apos;appliquer.
              <br />
              En cliquant sur Inscription, vous acceptez les{' '}
              <a href="/terms" className="text-primary">Conditions d&apos;utilisation</a>{' '}
              et la{' '}
              <a href="/privacy" className="text-primary">Politique de confidentialité</a>{' '}
              de PaniTechAcademy.
            </span>
          </label>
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
            {loading ? 'Inscription...' : 'Inscription'}
          </button>
        </div>

        <div className="form-group mt-4 mb-0 text-center">
          Vous avez déjà un compte ?{' '}
          <a href="/login" className="text-15px fw-700 text-primary">
            Connexion
          </a>
        </div>
      </form>
    </>
  )
}
