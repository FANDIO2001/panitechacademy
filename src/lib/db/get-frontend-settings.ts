'use server'

import { db } from '@/lib/db/connection'

/**
 * Récupère les paramètres frontend depuis la base de données
 * Utilisé pour obtenir les noms réels des fichiers d'images et les textes de la bannière
 */
export async function getFrontendSettings() {
  try {
    const settings = await db.$queryRaw<Array<{ key: string; value: string }>>`
      SELECT \`key\`, \`value\` 
      FROM frontend_settings 
      WHERE \`key\` IN ('dark_logo', 'light_logo', 'banner_image', 'favicon', 'small_logo', 'banner_title', 'banner_sub_title', 'banner_description')
    `
    
    return settings.reduce((acc, setting) => {
      acc[setting.key] = setting.value
      return acc
    }, {} as Record<string, string>)
  } catch (error) {
    console.error('Erreur lors de la récupération des frontend_settings:', error)
    return {}
  }
}

/**
 * Récupère spécifiquement les paramètres de la bannière
 */
export async function getBannerSettings() {
  try {
    const settings = await db.$queryRaw<Array<{ key: string; value: string }>>`
      SELECT \`key\`, \`value\` 
      FROM frontend_settings 
      WHERE \`key\` IN ('banner_title', 'banner_sub_title', 'banner_description', 'banner_image')
    `
    
    return settings.reduce((acc, setting) => {
      acc[setting.key] = setting.value || ''
      return acc
    }, {} as Record<string, string>)
  } catch (error) {
    console.error('Erreur lors de la récupération des paramètres de bannière:', error)
    return {
      banner_title: '',
      banner_sub_title: '',
      banner_description: '',
      banner_image: '',
    }
  }
}
