// Page de réinitialisation de mot de passe

import { Metadata } from 'next'
import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form'

export const metadata: Metadata = {
  title: 'Mot de passe oublié | PaniTech Academy',
  description: 'Réinitialisez votre mot de passe',
}

export default function ForgotPasswordPage() {
  return (
    <section className="category-course-list-area">
      <div className="container">
        <div className="row mb-5 mt-3">
          <div className="col-md-12 text-center">
            <h1 className="fw-700 text-3xl font-bold mb-2">Mot de passe oublié</h1>
            <p className="text-14px text-gray-600">
              Entrez votre email pour recevoir un lien de réinitialisation
            </p>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="sign-up-form">
              <ForgotPasswordForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
