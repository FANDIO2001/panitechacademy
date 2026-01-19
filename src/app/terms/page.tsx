// Page Conditions Générales

import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Conditions Générales | PaniTech Academy',
  description: 'Conditions générales d\'utilisation',
}

export default function TermsPage() {
  return (
    <section className="category-course-list-area">
      <div className="container">
        <div className="row mb-5 mt-3">
          <div className="col-md-12 text-center">
            <h1 className="fw-700 text-3xl font-bold mb-2">
              Conditions Générales d&apos;Utilisation
            </h1>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="bg-white p-4 radius-10">
              <h2 className="h4 mb-3">1. Acceptation des conditions</h2>
              <p>
                En accédant et en utilisant ce site web, vous acceptez d&apos;être
                lié par ces conditions générales d&apos;utilisation.
              </p>

              <h2 className="h4 mb-3 mt-4">2. Utilisation du service</h2>
              <p>
                Vous vous engagez à utiliser notre plateforme de manière
                légale et conforme à ces conditions.
              </p>

              <h2 className="h4 mb-3 mt-4">3. Propriété intellectuelle</h2>
              <p>
                Tout le contenu de ce site est protégé par les lois sur la
                propriété intellectuelle.
              </p>

              <h2 className="h4 mb-3 mt-4">4. Limitation de responsabilité</h2>
              <p>
                PaniTech Academy ne sera pas responsable des dommages directs
                ou indirects résultant de l&apos;utilisation de nos services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
