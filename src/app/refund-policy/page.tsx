// Page Politique de Remboursement

import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de Remboursement | PaniTech Academy',
  description: 'Politique de remboursement',
}

export default function RefundPolicyPage() {
  return (
    <section className="category-course-list-area">
      <div className="container">
        <div className="row mb-5 mt-3">
          <div className="col-md-12 text-center">
            <h1 className="fw-700 text-3xl font-bold mb-2">
              Politique de Remboursement
            </h1>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="bg-white p-4 radius-10">
              <h2 className="h4 mb-3">Garantie satisfait ou remboursé</h2>
              <p>
                Nous offrons une garantie de remboursement de 30 jours. Si vous
                n&apos;êtes pas satisfait de votre achat, vous pouvez demander un
                remboursement dans les 30 jours suivant l&apos;achat.
              </p>

              <h2 className="h4 mb-3 mt-4">Conditions de remboursement</h2>
              <ul>
                <li>La demande doit être faite dans les 30 jours</li>
                <li>Vous ne devez pas avoir complété plus de 50% du cours</li>
                <li>Le remboursement sera traité dans les 5-7 jours ouvrables</li>
              </ul>

              <h2 className="h4 mb-3 mt-4">Comment demander un remboursement</h2>
              <p>
                Contactez notre service client avec votre numéro de commande et
                la raison de votre demande de remboursement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
