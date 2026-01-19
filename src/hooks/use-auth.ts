// Hook personnalisé pour l'authentification

'use client'

import { useSession } from 'next-auth/react'

export function useAuth() {
  const { data: session, status } = useSession()

  return {
    user: session?.user,
    isAuthenticated: !!session?.user,
    isLoading: status === 'loading',
    isAdmin: session?.user?.roleId === 1,
    isInstructor: session?.user?.isInstructor === true,
  }
}
