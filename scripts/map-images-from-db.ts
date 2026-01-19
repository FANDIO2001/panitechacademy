/**
 * Script pour mapper les fichiers d'images depuis la base de données
 * 
 * Ce script récupère les noms réels des fichiers depuis frontend_settings
 * et crée des copies avec les noms attendus par l'application
 */

import { PrismaClient } from '@prisma/client'
import * as fs from 'fs'
import * as path from 'path'

const prisma = new PrismaClient()

async function mapImages() {
  try {
    // Récupérer les noms de fichiers depuis la BD
    const settings = await prisma.$queryRaw<Array<{ key: string; value: string }>>`
      SELECT \`key\`, \`value\` 
      FROM frontend_settings 
      WHERE \`key\` IN ('dark_logo', 'light_logo', 'banner_image', 'favicon', 'small_logo')
    `

    const sourceDir = path.join(process.cwd(), 'public', 'uploads', 'system')
    const publicDir = path.join(process.cwd(), 'public')

    const mappings: Record<string, string> = {
      dark_logo: 'dark_logo.png',
      light_logo: 'light_logo.png',
      banner_image: 'banner_image.jpg',
      favicon: 'favicon.ico',
      small_logo: 'small_logo.png',
    }

    for (const setting of settings) {
      const dbFilename = setting.value
      const targetFilename = mappings[setting.key]

      if (dbFilename && targetFilename) {
        const sourcePath = path.join(sourceDir, dbFilename)
        let targetPath: string

        if (setting.key === 'favicon') {
          targetPath = path.join(publicDir, 'favicon.ico')
        } else {
          targetPath = path.join(sourceDir, targetFilename)
        }

        if (fs.existsSync(sourcePath)) {
          fs.copyFileSync(sourcePath, targetPath)
          console.log(`✅ Copié: ${dbFilename} -> ${targetFilename}`)
        } else {
          console.log(`⚠️  Fichier non trouvé: ${dbFilename} (${setting.key})`)
        }
      }
    }

    console.log('\n✅ Mapping terminé!')
  } catch (error) {
    console.error('❌ Erreur:', error)
  } finally {
    await prisma.$disconnect()
  }
}

mapImages()
