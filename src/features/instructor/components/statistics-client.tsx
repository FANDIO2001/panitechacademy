'use client'

// Client Component pour les Statistiques

interface StatisticsClientProps {
  statistics: {
    totalCourses: number
    activeCourses: number
    pendingCourses: number
    draftCourses: number
    totalEnrollments: number
    totalRevenue: number
    pendingRevenue: number
  } | null
}

export function StatisticsClient({ statistics }: StatisticsClientProps) {
  if (!statistics) {
    return (
      <div className="user-dashboard-content">
        <div className="bg-white p-4 radius-10">
          <p className="text-muted">Chargement des statistiques...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="user-dashboard-content">
      <div className="bg-white p-4 radius-10">
        <h2 className="mb-4">Statistiques</h2>

        <div className="row">
          {/* Cartes de statistiques */}
          <div className="col-md-6 col-lg-3 mb-4">
            <div className="card text-center">
              <div className="card-body">
                <i className="fas fa-book fa-2x text-primary mb-3"></i>
                <h3>{statistics.totalCourses}</h3>
                <p className="text-muted mb-0">Total des cours</p>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3 mb-4">
            <div className="card text-center">
              <div className="card-body">
                <i className="fas fa-check-circle fa-2x text-success mb-3"></i>
                <h3>{statistics.activeCourses}</h3>
                <p className="text-muted mb-0">Cours actifs</p>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3 mb-4">
            <div className="card text-center">
              <div className="card-body">
                <i className="fas fa-users fa-2x text-info mb-3"></i>
                <h3>{statistics.totalEnrollments}</h3>
                <p className="text-muted mb-0">Inscriptions</p>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3 mb-4">
            <div className="card text-center">
              <div className="card-body">
                <i className="fas fa-dollar-sign fa-2x text-warning mb-3"></i>
                <h3>{statistics.totalRevenue.toFixed(2)} €</h3>
                <p className="text-muted mb-0">Revenus totaux</p>
              </div>
            </div>
          </div>
        </div>

        {/* Détails supplémentaires */}
        <div className="row mt-4">
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Répartition des cours</h5>
              </div>
              <div className="card-body">
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <span className="badge bg-success me-2">
                      {statistics.activeCourses}
                    </span>
                    Cours actifs
                  </li>
                  <li className="mb-2">
                    <span className="badge bg-warning me-2">
                      {statistics.pendingCourses}
                    </span>
                    Cours en attente
                  </li>
                  <li className="mb-2">
                    <span className="badge bg-secondary me-2">
                      {statistics.draftCourses}
                    </span>
                    Brouillons
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Revenus</h5>
              </div>
              <div className="card-body">
                <p>
                  <strong>Revenus totaux :</strong>{' '}
                  {statistics.totalRevenue.toFixed(2)} €
                </p>
                {statistics.pendingRevenue > 0 && (
                  <p>
                    <strong>Revenus en attente :</strong>{' '}
                    {statistics.pendingRevenue.toFixed(2)} €
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
