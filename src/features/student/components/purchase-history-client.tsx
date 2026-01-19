'use client'

// Client Component pour l'Historique d'Achat

import Link from 'next/link'

interface PurchaseHistoryClientProps {
  purchases: any[]
}

export function PurchaseHistoryClient({
  purchases,
}: PurchaseHistoryClientProps) {
  if (purchases.length === 0) {
    return (
      <div className="user-dashboard-content">
        <div className="bg-white p-4 radius-10">
          <h2 className="mb-4">Historique d&apos;achat</h2>
          <div className="text-center py-5">
            <i className="fas fa-history text-muted" style={{ fontSize: '64px' }}></i>
            <p className="text-muted mt-3">Aucun achat pour le moment.</p>
            <Link href="/courses" className="btn btn-primary mt-3">
              Parcourir les cours
            </Link>
          </div>
        </div>
      </div>
    )
  }

  function formatDate(timestamp: number) {
    return new Date(timestamp * 1000).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  function formatPrice(amount: number) {
    return `${amount.toFixed(2)} €`
  }

  return (
    <div className="user-dashboard-content">
      <div className="bg-white p-4 radius-10">
        <h2 className="mb-4">Historique d&apos;achat ({purchases.length})</h2>

        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Date</th>
                <th>Cours</th>
                <th>Instructeur</th>
                <th>Montant</th>
                <th>Méthode de paiement</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {purchases.map((purchase) => {
                const courseUrl = `/course/${purchase.course?.title
                  ?.toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/(^-|-$)/g, '')}/${purchase.courseId}`

                return (
                  <tr key={purchase.id}>
                    <td>{formatDate(purchase.dateAdded)}</td>
                    <td>
                      {purchase.course ? (
                        <Link href={courseUrl}>{purchase.course.title}</Link>
                      ) : (
                        <span className="text-muted">Cours supprimé</span>
                      )}
                    </td>
                    <td>
                      {purchase.course?.creatorUser ? (
                        `${purchase.course.creatorUser.firstName} ${purchase.course.creatorUser.lastName}`
                      ) : (
                        <span className="text-muted">-</span>
                      )}
                    </td>
                    <td>{formatPrice(purchase.amount)}</td>
                    <td>{purchase.paymentType || 'N/A'}</td>
                    <td>
                      <span
                        className={`badge ${
                          purchase.status === 'paid'
                            ? 'bg-success'
                            : purchase.status === 'pending'
                            ? 'bg-warning'
                            : 'bg-danger'
                        }`}
                      >
                        {purchase.status === 'paid'
                          ? 'Payé'
                          : purchase.status === 'pending'
                          ? 'En attente'
                          : 'Échoué'}
                      </span>
                    </td>
                    <td>
                      {purchase.course && (
                        <Link
                          href={`/dashboard/student/my-courses/${purchase.courseId}`}
                          className="btn btn-sm btn-primary"
                        >
                          Accéder
                        </Link>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
