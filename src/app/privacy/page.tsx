// Page Politique de Confidentialité

import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de Confidentialité | PaniTech Academy',
  description: 'Politique de confidentialité',
}

export default function PrivacyPage() {
  return (
    <section className="category-course-list-area">
      <div className="container">
        <div className="row mb-5 mt-3">
          <div className="col-md-12 text-center">
            <h1 className="fw-700 text-3xl font-bold mb-2">
              Politique de Confidentialité
            </h1>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="bg-white p-4 radius-10">
              <h2 className="h4 mb-3">1. Collecte d&apos;informations</h2>
              <p>
                Nous collectons des informations que vous nous fournissez
                directement lors de l&apos;inscription et de l&apos;utilisation de
                nos services.
              </p>

              <h2 className="h4 mb-3 mt-4">2. Utilisation des données</h2>
              <p>
                Nous utilisons vos données pour fournir, maintenir et améliorer
                nos services.
              </p>

              <h2 className="h4 mb-3 mt-4">3. Protection des données</h2>
              <p>
                Nous mettons en œuvre des mesures de sécurité appropriées pour
                protéger vos informations personnelles.
              </p>

              <h2 className="h4 mb-3 mt-4">4. Partage des données</h2>
              <p>
                Nous ne vendons pas vos données personnelles à des tiers.
              </p>

              <h2 className="h4 mb-3 mt-4">5. Vos droits</h2>
              <p>
                Vous avez le droit d&apos;accéder, de modifier ou de supprimer vos
                données personnelles à tout moment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
