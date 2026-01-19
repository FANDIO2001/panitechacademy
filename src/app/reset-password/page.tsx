// Page de réinitialisation de mot de passe avec token

import { Metadata } from 'next'
import { ResetPasswordForm } from '@/features/auth/components/reset-password-form'

export const metadata: Metadata = {
  title: 'Réinitialiser le mot de passe | PaniTech Academy',
  description: 'Réinitialisez votre mot de passe',
}

export default function ResetPasswordPage({
  searchParams,
}: {
  searchParams: { token?: string }
}) {
  return (
    <section className="category-course-list-area">
      <div className="container">
        <div className="row mb-5 mt-3">
          <div className="col-md-12 text-center">
            <h1 className="fw-700 text-3xl font-bold mb-2">
              Réinitialiser le mot de passe
            </h1>
            <p className="text-14px text-gray-600">
              Entrez votre nouveau mot de passe
            </p>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="sign-up-form">
              <ResetPasswordForm token={searchParams.token} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
