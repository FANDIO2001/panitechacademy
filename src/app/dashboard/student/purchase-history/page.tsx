// Page Historique d'Achat - Dashboard Étudiant

import { Metadata } from 'next'
import { getPurchaseHistoryAction } from '@/features/student/actions/get-purchase-history'
import { PurchaseHistoryClient } from '@/features/student/components/purchase-history-client'

export const metadata: Metadata = {
  title: 'Historique d\'Achat | Dashboard Étudiant',
  description: 'Votre historique d\'achat',
}

export default async function PurchaseHistoryPage() {
  const historyResult = await getPurchaseHistoryAction()
  const purchases = historyResult.success ? historyResult.data.purchases : []

  return <PurchaseHistoryClient purchases={purchases} />
}
