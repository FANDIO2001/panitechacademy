// Page Notifications - Dashboard Étudiant

import { Metadata } from 'next'
import { getNotificationsAction } from '@/features/student/actions/get-notifications'
import { NotificationsClient } from '@/features/student/components/notifications-client'

export const metadata: Metadata = {
  title: 'Notifications | Dashboard Étudiant',
  description: 'Vos notifications',
}

export default async function NotificationsPage() {
  const notificationsResult = await getNotificationsAction()
  const notifications = notificationsResult.success
    ? notificationsResult.data.notifications
    : []

  return <NotificationsClient notifications={notifications} />
}
