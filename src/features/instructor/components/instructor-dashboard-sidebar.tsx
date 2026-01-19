'use client'

// Sidebar du Dashboard Instructeur

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/hooks/use-auth'

export function InstructorDashboardSidebar() {
  const pathname = usePathname()
  const { user } = useAuth()

  const menuItems = [
    {
      href: '/dashboard/instructor/my-courses',
      icon: 'fas fa-book',
      label: 'Mes cours',
      pageName: 'my-courses',
    },
    {
      href: '/dashboard/instructor/create-course',
      icon: 'fas fa-plus-circle',
      label: 'Créer un cours',
      pageName: 'create-course',
    },
    {
      href: '/dashboard/instructor/statistics',
      icon: 'fas fa-chart-bar',
      label: 'Statistiques',
      pageName: 'statistics',
    },
    {
      href: '/dashboard/instructor/students',
      icon: 'fas fa-users',
      label: 'Mes étudiants',
      pageName: 'students',
    },
    {
      href: '/dashboard/instructor/payments',
      icon: 'fas fa-dollar-sign',
      label: 'Paiements',
      pageName: 'payments',
    },
    {
      href: '/dashboard/instructor/profile',
      icon: 'fas fa-user',
      label: 'Mon profil',
      pageName: 'profile',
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
            alt={user?.name || 'Instructeur'}
            className="img-fluid"
            style={{ width: '80px', height: '80px', borderRadius: '50%' }}
          />
        </div>
        <div className="user-info">
          <h4>{user?.name || 'Instructeur'}</h4>
          <p className="text-muted">{user?.email}</p>
          <span className="badge bg-primary">Instructeur</span>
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
