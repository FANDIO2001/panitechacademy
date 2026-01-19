// Hook personnalisé pour les appels API avec React Query

import { useQuery, useMutation, UseQueryOptions, UseMutationOptions } from '@tanstack/react-query'
import { api, ApiErrorResponse } from '@/lib/api'
import { AxiosRequestConfig } from 'axios'

/**
 * Hook pour les requêtes GET
 */
export function useApiQuery<T = any>(
  key: string[],
  url: string,
  config?: AxiosRequestConfig,
  options?: Omit<UseQueryOptions<T, ApiErrorResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery<T, ApiErrorResponse>({
    queryKey: key,
    queryFn: () => api.get<T>(url, config),
    ...options,
  })
}

/**
 * Hook pour les mutations (POST, PUT, PATCH, DELETE)
 */
export function useApiMutation<TData = any, TVariables = any>(
  method: 'post' | 'put' | 'patch' | 'delete',
  url: string,
  options?: Omit<UseMutationOptions<TData, ApiErrorResponse, TVariables>, 'mutationFn'>
) {
  return useMutation<TData, ApiErrorResponse, TVariables>({
    mutationFn: (data: TVariables) => {
      if (method === 'delete') {
        return api.delete<TData>(url)
      }
      return api[method]<TData>(url, data)
    },
    ...options,
  })
}

/**
 * Hook pour les mutations POST
 */
export function useApiPost<TData = any, TVariables = any>(
  url: string,
  options?: Omit<UseMutationOptions<TData, ApiErrorResponse, TVariables>, 'mutationFn'>
) {
  return useApiMutation<TData, TVariables>('post', url, options)
}

/**
 * Hook pour les mutations PUT
 */
export function useApiPut<TData = any, TVariables = any>(
  url: string,
  options?: Omit<UseMutationOptions<TData, ApiErrorResponse, TVariables>, 'mutationFn'>
) {
  return useApiMutation<TData, TVariables>('put', url, options)
}

/**
 * Hook pour les mutations PATCH
 */
export function useApiPatch<TData = any, TVariables = any>(
  url: string,
  options?: Omit<UseMutationOptions<TData, ApiErrorResponse, TVariables>, 'mutationFn'>
) {
  return useApiMutation<TData, TVariables>('patch', url, options)
}

/**
 * Hook pour les mutations DELETE
 */
export function useApiDelete<TData = any>(
  url: string,
  options?: Omit<UseMutationOptions<TData, ApiErrorResponse, void>, 'mutationFn'>
) {
  return useApiMutation<TData, void>('delete', url, options)
}
