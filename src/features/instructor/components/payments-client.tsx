'use client'

// Client Component pour les Paiements

interface PaymentsClientProps {
  payments: any[]
  totalRevenue: number
}

export function PaymentsClient({
  payments,
  totalRevenue,
}: PaymentsClientProps) {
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

  if (payments.length === 0) {
    return (
      <div className="user-dashboard-content">
        <div className="bg-white p-4 radius-10">
          <h2 className="mb-4">Paiements</h2>
          <div className="text-center py-5">
            <i className="fas fa-dollar-sign text-muted" style={{ fontSize: '64px' }}></i>
            <p className="text-muted mt-3">Aucun paiement pour le moment.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="user-dashboard-content">
      <div className="bg-white p-4 radius-10">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">Paiements</h2>
          <div className="text-end">
            <h4 className="text-primary mb-0">
              Revenus totaux : {formatPrice(totalRevenue)}
            </h4>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Date</th>
                <th>Cours</th>
                <th>Étudiant</th>
                <th>Montant</th>
                <th>Méthode</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id}>
                  <td>{formatDate(payment.dateAdded)}</td>
                  <td>
                    {payment.course ? (
                      payment.course.title
                    ) : (
                      <span className="text-muted">Cours supprimé</span>
                    )}
                  </td>
                  <td>
                    {payment.user ? (
                      `${payment.user.firstName} ${payment.user.lastName}`
                    ) : (
                      <span className="text-muted">-</span>
                    )}
                  </td>
                  <td>{formatPrice(payment.amount)}</td>
                  <td>{payment.paymentType || 'N/A'}</td>
                  <td>
                    <span
                      className={`badge ${
                        payment.status === 'paid'
                          ? 'bg-success'
                          : payment.status === 'pending'
                          ? 'bg-warning'
                          : 'bg-danger'
                      }`}
                    >
                      {payment.status === 'paid'
                        ? 'Payé'
                        : payment.status === 'pending'
                        ? 'En attente'
                        : 'Échoué'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
