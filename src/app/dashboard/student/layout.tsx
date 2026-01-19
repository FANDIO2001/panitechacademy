// Layout du Dashboard Étudiant

import { Metadata } from 'next'
import { StudentDashboardSidebar } from '@/features/student/components/student-dashboard-sidebar'
import { requireAuth } from '@/lib/server-actions'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Dashboard Étudiant | PaniTech Academy',
  description: 'Tableau de bord étudiant',
}

export default async function StudentDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Vérifier l'authentification
  try {
    await requireAuth()
  } catch {
    redirect('/login')
  }

  // Vérifier que l'utilisateur n'est pas admin ou instructeur uniquement
  // (Les admins et instructeurs peuvent aussi être étudiants)

  return (
    <section className="user-dashboard-area">
      <div className="container">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-4 col-lg-3">
            <StudentDashboardSidebar />
          </div>

          {/* Contenu principal */}
          <div className="col-md-8 col-lg-9">
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
