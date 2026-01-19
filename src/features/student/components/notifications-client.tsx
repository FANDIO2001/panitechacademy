'use client'

// Client Component pour les Notifications

interface NotificationsClientProps {
  notifications: any[]
}

export function NotificationsClient({
  notifications,
}: NotificationsClientProps) {
  if (notifications.length === 0) {
    return (
      <div className="user-dashboard-content">
        <div className="bg-white p-4 radius-10">
          <h2 className="mb-4">Notifications</h2>
          <div className="text-center py-5">
            <i className="far fa-bell text-muted" style={{ fontSize: '64px' }}></i>
            <p className="text-muted mt-3">Aucune notification pour le moment.</p>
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
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="user-dashboard-content">
      <div className="bg-white p-4 radius-10">
        <h2 className="mb-4">Notifications ({notifications.length})</h2>

        <div className="list-group">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`list-group-item ${
                !notification.read ? 'list-group-item-primary' : ''
              }`}
            >
              <div className="d-flex w-100 justify-content-between">
                <h5 className="mb-1">{notification.title || 'Notification'}</h5>
                <small>{formatDate(notification.dateAdded)}</small>
              </div>
              <p className="mb-1">{notification.description || ''}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
