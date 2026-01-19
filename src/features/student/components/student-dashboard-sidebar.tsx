'use client'

// Sidebar du Dashboard Étudiant

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/hooks/use-auth'

export function StudentDashboardSidebar() {
  const pathname = usePathname()
  const { user } = useAuth()

  const menuItems = [
    {
      href: '/dashboard/student/my-courses',
      icon: 'fas fa-fast-forward',
      label: 'Mes cours',
      pageName: 'my-courses',
    },
    {
      href: '/dashboard/student/wishlist',
      icon: 'far fa-heart',
      label: 'Ma liste de souhaits',
      pageName: 'wishlist',
    },
    {
      href: '/dashboard/student/messages',
      icon: 'far fa-comments',
      label: 'Mes messages',
      pageName: 'messages',
    },
    {
      href: '/dashboard/student/purchase-history',
      icon: 'fas fa-history',
      label: 'Historique d\'achat',
      pageName: 'purchase-history',
    },
    {
      href: '/dashboard/student/profile',
      icon: 'fas fa-user',
      label: 'Mon profil',
      pageName: 'profile',
    },
    {
      href: '/dashboard/student/notifications',
      icon: 'far fa-bell',
      label: 'Notifications',
      pageName: 'notifications',
    },
  ]

  function isActive(pageName: string) {
    return pathname?.includes(pageName)
  }

  return (
    <div className="user-dashboard-sidebar">
      <div className="user-box">
        <div className="user-image">
          <img
            src={user?.image || '/default-avatar.png'}
            alt={user?.name || 'User'}
            className="img-fluid"
            style={{ width: '80px', height: '80px', borderRadius: '50%' }}
          />
        </div>
        <div className="user-info">
          <h4>{user?.name || 'Utilisateur'}</h4>
          <p className="text-muted">{user?.email}</p>
        </div>
      </div>

      <ul className="user-dashboard-menu">
        {menuItems.map((item) => (
          <li
            key={item.href}
            className={isActive(item.pageName) ? 'active' : ''}
          >
            <Link href={item.href}>
              <i className={item.icon}></i> {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
