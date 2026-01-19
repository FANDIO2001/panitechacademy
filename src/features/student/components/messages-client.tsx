'use client'

// Client Component pour les Messages

export function MessagesClient() {
  return (
    <div className="user-dashboard-content">
      <div className="bg-white p-4 radius-10">
        <h2 className="mb-4">Mes messages</h2>
        <div className="text-center py-5">
          <i className="far fa-comments text-muted" style={{ fontSize: '64px' }}></i>
          <p className="text-muted mt-3">
            Le système de messagerie sera implémenté dans une phase ultérieure.
          </p>
        </div>
      </div>
    </div>
  )
}
