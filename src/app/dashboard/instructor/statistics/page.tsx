// Page Statistiques - Dashboard Instructeur

import { Metadata } from 'next'
import { getInstructorStatisticsAction } from '@/features/instructor/actions/get-statistics'
import { StatisticsClient } from '@/features/instructor/components/statistics-client'

export const metadata: Metadata = {
  title: 'Statistiques | Dashboard Instructeur',
  description: 'Statistiques de vos cours',
}

export default async function StatisticsPage() {
  const statsResult = await getInstructorStatisticsAction()
  const statistics = statsResult.success ? statsResult.data : null

  return <StatisticsClient statistics={statistics} />
}
