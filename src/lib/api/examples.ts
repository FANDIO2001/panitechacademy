// Exemples d'utilisation de l'API client
// Ce fichier sert de référence et peut être supprimé en production

import { api } from './client'

/**
 * Exemple 1 : Récupérer la liste des cours
 */
export async function getCoursesExample() {
  try {
    const response = await api.get('/courses', {
      params: {
        page: 1,
        limit: 12,
        category: 'security',
      },
    })
    return response
  } catch (error: any) {
    console.error('Erreur:', error.message)
    throw error
  }
}

/**
 * Exemple 2 : Créer un cours
 */
export async function createCourseExample() {
  try {
    const response = await api.post('/courses', {
      title: 'Nouveau cours',
      description: 'Description du cours',
      price: 99.99,
      categoryId: 1,
    })
    return response
  } catch (error: any) {
    console.error('Erreur:', error.message)
    if (error.errors) {
      console.error('Erreurs de validation:', error.errors)
    }
    throw error
  }
}

/**
 * Exemple 3 : Upload de fichier
 */
export async function uploadFileExample(file: File) {
  try {
    const formData = new FormData()
    formData.append('file', file)

    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response
  } catch (error: any) {
    console.error('Erreur upload:', error.message)
    throw error
  }
}

/**
 * Exemple 4 : Mise à jour partielle
 */
export async function updateCourseExample(courseId: number, data: Partial<any>) {
  try {
    const response = await api.patch(`/courses/${courseId}`, data)
    return response
  } catch (error: any) {
    console.error('Erreur:', error.message)
    throw error
  }
}

/**
 * Exemple 5 : Suppression
 */
export async function deleteCourseExample(courseId: number) {
  try {
    await api.delete(`/courses/${courseId}`)
    return { success: true }
  } catch (error: any) {
    console.error('Erreur:', error.message)
    throw error
  }
}
