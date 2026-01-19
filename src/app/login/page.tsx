// Page de connexion - Respecte le design original

import { Metadata } from 'next'
import { LoginForm } from '@/features/auth/components/login-form'

export const metadata: Metadata = {
  title: 'Connexion | PaniTech Academy',
  description: 'Connectez-vous à votre compte PaniTech Academy',
}

export default function LoginPage() {
  return (
    <section className="category-course-list-area">
      <div className="container">
        <div className="row mb-5 mt-3">
          <div className="col-md-12 text-center">
            <h1 className="fw-700 text-3xl font-bold mb-2">Connexion</h1>
            <p className="text-14px text-gray-600">
              Fournissez vos identifiants de connexion valides
            </p>
          </div>
        </div>
        <div className="row">
          {/* Image à gauche (masquée sur mobile) */}
          <div className="col-lg-6 d-none d-lg-block text-center">
            <div className="mt-4">
              <img
                src="/uploads/system/login-background-image.jpeg"
                alt="PaniTech Academy"
                className="w-100"
                style={{ maxHeight: '500px', objectFit: 'contain' }}
              />
            </div>
          </div>

          {/* Formulaire à droite */}
          <div className="col-lg-6">
            <div className="sign-up-form">
              <LoginForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
