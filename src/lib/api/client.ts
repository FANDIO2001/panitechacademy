// Client Axios configuré pour le projet

import axios, { AxiosInstance, AxiosError, AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios'

// Types pour les réponses API
export interface ApiErrorResponse {
  error: string
  errors?: Record<string, string[]>
  message?: string
}

// Configuration de base
const baseURL = process.env.NEXT_PUBLIC_API_URL || '/api'

/**
 * Crée une instance Axios configurée
 */
export function createApiClient(): AxiosInstance {
  const client = axios.create({
    baseURL,
    timeout: 30000, // 30 secondes
    headers: {
      'Content-Type': 'application/json',
    },
    withCredentials: true, // Pour les cookies de session
  })

  // Intercepteur de requête
  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      // Ajouter le token d'authentification si disponible
      if (typeof window !== 'undefined') {
        // TODO: Récupérer le token depuis NextAuth ou localStorage
        // const token = localStorage.getItem('auth_token')
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`
        // }
      }

      // Ajouter un timestamp pour éviter le cache
      config.params = {
        ...config.params,
        _t: Date.now(),
      }

      return config
    },
    (error: AxiosError) => {
      return Promise.reject(error)
    }
  )

  // Intercepteur de réponse
  client.interceptors.response.use(
    (response) => {
      // Retourner directement les données si la structure est { data: ... }
      if (response.data && typeof response.data === 'object' && 'data' in response.data) {
        return response.data
      }
      return response
    },
    (error: AxiosError<ApiErrorResponse>) => {
      // Gestion centralisée des erreurs
      if (error.response) {
        // Erreur avec réponse du serveur
        const { status, data } = error.response

        // Erreur 401 - Non authentifié
        if (status === 401) {
          // TODO: Rediriger vers la page de connexion
          // window.location.href = '/login'
          console.error('Non authentifié - redirection nécessaire')
        }

        // Erreur 403 - Accès refusé
        if (status === 403) {
          console.error('Accès refusé')
        }

        // Erreur 404 - Ressource non trouvée
        if (status === 404) {
          console.error('Ressource non trouvée')
        }

        // Erreur 500+ - Erreur serveur
        if (status >= 500) {
          console.error('Erreur serveur')
        }

        // Retourner l'erreur formatée
        return Promise.reject({
          message: data?.error || data?.message || error.message,
          errors: data?.errors,
          status,
          data: data,
        })
      } else if (error.request) {
        // Requête envoyée mais pas de réponse
        return Promise.reject({
          message: 'Aucune réponse du serveur. Vérifiez votre connexion.',
          status: 0,
        })
      } else {
        // Erreur lors de la configuration de la requête
        return Promise.reject({
          message: error.message || 'Une erreur est survenue',
          status: 0,
        })
      }
    }
  )

  return client
}

// Instance par défaut
export const apiClient = createApiClient()

// Helpers pour les méthodes HTTP
export const api = {
  get: <T = any>(url: string, config?: AxiosRequestConfig) =>
    apiClient.get<T>(url, config).then((res) => res.data),

  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) =>
    apiClient.post<T>(url, data, config).then((res) => res.data),

  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) =>
    apiClient.put<T>(url, data, config).then((res) => res.data),

  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) =>
    apiClient.patch<T>(url, data, config).then((res) => res.data),

  delete: <T = any>(url: string, config?: AxiosRequestConfig) =>
    apiClient.delete<T>(url, config).then((res) => res.data),
}
