// Page Messages - Dashboard Étudiant

import { Metadata } from 'next'
import { MessagesClient } from '@/features/student/components/messages-client'

export const metadata: Metadata = {
  title: 'Mes Messages | Dashboard Étudiant',
  description: 'Vos messages',
}

export default function MessagesPage() {
  return <MessagesClient />
}
