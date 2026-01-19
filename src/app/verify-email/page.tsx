// Page de vérification email - Respecte le design original

import { Metadata } from 'next'
import { VerifyEmailForm } from '@/features/auth/components/verify-email-form'

export const metadata: Metadata = {
  title: 'Vérification Email | PaniTech Academy',
  description: 'Vérifiez votre adresse email',
}

export default function VerifyEmailPage() {
  return (
    <section className="category-course-list-area">
      <div className="container">
        <div className="row mb-5 mt-3">
          <div className="col-md-12 text-center">
            <h1 className="fw-700 text-3xl font-bold mb-2">Vérification Email</h1>
            <p className="text-14px text-gray-600">
              Entrez le code de vérification envoyé à votre email
            </p>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="sign-up-form">
              <VerifyEmailForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
