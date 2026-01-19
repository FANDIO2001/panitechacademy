// Page Paiements - Dashboard Instructeur

import { Metadata } from 'next'
import { getInstructorPaymentsAction } from '@/features/instructor/actions/get-payments'
import { PaymentsClient } from '@/features/instructor/components/payments-client'

export const metadata: Metadata = {
  title: 'Paiements | Dashboard Instructeur',
  description: 'Vos paiements et revenus',
}

export default async function PaymentsPage() {
  const paymentsResult = await getInstructorPaymentsAction()
  const payments = paymentsResult.success ? paymentsResult.data.payments : []
  const totalRevenue = paymentsResult.success
    ? paymentsResult.data.totalRevenue
    : 0

  return <PaymentsClient payments={payments} totalRevenue={totalRevenue} />
}
