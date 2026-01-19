/**
 * Script Node.js pour mapper les fichiers d'images depuis la base de données
 * 
 * Utilisation: node scripts/map-images-from-db.js
 */

const { PrismaClient } = require('@prisma/client')
const fs = require('fs')
const path = require('path')

const prisma = new PrismaClient()

async function mapImages() {
  try {
    console.log('🔍 Récupération des noms de fichiers depuis la base de données...\n')

    // Récupérer les noms de fichiers depuis la BD
    const settings = await prisma.$queryRaw`
      SELECT \`key\`, \`value\` 
      FROM frontend_settings 
      WHERE \`key\` IN ('dark_logo', 'light_logo', 'banner_image', 'favicon', 'small_logo')
    `

    const sourceDir = path.join(process.cwd(), 'public', 'uploads', 'system')
    const publicDir = path.join(process.cwd(), 'public')

    const mappings = {
      dark_logo: 'dark_logo.png',
      light_logo: 'light_logo.png',
      banner_image: 'banner_image.jpg',
      favicon: 'favicon.ico',
      small_logo: 'small_logo.png',
    }

    console.log('📋 Paramètres trouvés dans la BD:')
    settings.forEach(s => {
      console.log(`  - ${s.key}: ${s.value || '(vide)'}`)
    })
    console.log('')

    for (const setting of settings) {
      const dbFilename = setting.value
      const targetFilename = mappings[setting.key]

      if (dbFilename && targetFilename) {
        const sourcePath = path.join(sourceDir, dbFilename)
        let targetPath

        if (setting.key === 'favicon') {
          targetPath = path.join(publicDir, 'favicon.ico')
        } else {
          targetPath = path.join(sourceDir, targetFilename)
        }

        if (fs.existsSync(sourcePath)) {
          fs.copyFileSync(sourcePath, targetPath)
          console.log(`✅ ${setting.key}: ${dbFilename} -> ${targetFilename}`)
        } else {
          console.log(`⚠️  ${setting.key}: Fichier non trouvé: ${dbFilename}`)
        }
      } else if (!dbFilename) {
        console.log(`⚠️  ${setting.key}: Aucun nom de fichier dans la BD`)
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
