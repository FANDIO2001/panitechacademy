// Page À propos

import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'À propos | PaniTech Academy',
  description: 'Découvrez PaniTech Academy',
}

export default function AboutPage() {
  return (
    <section className="category-course-list-area">
      <div className="container">
        <div className="row mb-5 mt-3">
          <div className="col-md-12 text-center">
            <h1 className="fw-700 text-3xl font-bold mb-2">À propos de nous</h1>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="bg-white p-4 radius-10">
              <h2 className="h3 mb-4">Notre Mission</h2>
              <p>
                PaniTech Academy est une plateforme d&apos;apprentissage en ligne
                dédiée à offrir une formation professionnelle de qualité dans le
                domaine des technologies de l&apos;information.
              </p>

              <h2 className="h3 mb-4 mt-5">Notre Vision</h2>
              <p>
                Nous visons à rendre l&apos;éducation technologique accessible à
                tous, en proposant des cours de qualité dispensés par des
                instructeurs expérimentés.
              </p>

              <h2 className="h3 mb-4 mt-5">Nos Valeurs</h2>
              <ul>
                <li>Excellence dans l&apos;enseignement</li>
                <li>Accessibilité pour tous</li>
                <li>Innovation constante</li>
                <li>Support continu aux étudiants</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
