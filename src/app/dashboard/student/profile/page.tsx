// Page Profil - Dashboard Étudiant

import { Metadata } from 'next'
import { requireAuth } from '@/lib/server-actions'
import { db } from '@/lib/db/connection'
import { StudentProfileClient } from '@/features/student/components/student-profile-client'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Mon Profil | Dashboard Étudiant',
  description: 'Gérer votre profil',
}

export default async function StudentProfilePage() {
  let userId: number
  try {
    const authResult = await requireAuth()
    userId = authResult.userId
  } catch {
    redirect('/login')
  }

  // Récupérer les détails complets de l'utilisateur
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      role: true,
    },
  })

  if (!user) {
    return null
  }

  return <StudentProfileClient user={user} />
}
