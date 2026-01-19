// Layout du Dashboard Instructeur

import { Metadata } from 'next'
import { InstructorDashboardSidebar } from '@/features/instructor/components/instructor-dashboard-sidebar'
import { requireAuth } from '@/lib/server-actions'
import { redirect } from 'next/navigation'
import { db } from '@/lib/db/connection'

export const metadata: Metadata = {
  title: 'Dashboard Instructeur | PaniTech Academy',
  description: 'Tableau de bord instructeur',
}

export default async function InstructorDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Vérifier l'authentification
  let userId: number
  try {
    const authResult = await requireAuth()
    userId = authResult.userId
  } catch {
    redirect('/login')
  }

  // Vérifier que l'utilisateur est instructeur
  const user = await db.user.findUnique({
    where: { id: userId },
  })

  if (!user || user.isInstructor !== 1) {
    redirect('/dashboard/student')
  }

  return (
    <section className="user-dashboard-area">
      <div className="container">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-4 col-lg-3">
            <InstructorDashboardSidebar />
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
