'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'

/**
 * Provider pour React Query
 * Fournit le QueryClient à toute l'application
 */
export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Temps avant qu'une requête soit considérée comme stale (5 minutes)
            staleTime: 5 * 60 * 1000,
            // Temps de cache (10 minutes)
            gcTime: 10 * 60 * 1000,
            // Réessayer 3 fois en cas d'erreur
            retry: 3,
            // Délai entre les tentatives (1 seconde)
            retryDelay: 1000,
            // Réflechir en arrière-plan
            refetchOnWindowFocus: false,
            // Ne pas refetch sur reconnect
            refetchOnReconnect: false,
          },
          mutations: {
            // Réessayer 1 fois en cas d'erreur
            retry: 1,
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* DevTools uniquement en développement */}
      {process.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  )
}
