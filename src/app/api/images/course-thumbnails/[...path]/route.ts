import { NextRequest, NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

/**
 * Route API pour servir les images de cours depuis le dossier PHP
 * Usage: /api/images/course-thumbnails/[filename]
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  try {
    const filename = params.path.join('/')
    
    if (!filename) {
      return new NextResponse('Filename required', { status: 400 })
    }

    // Chemin vers le dossier PHP original
    const phpUploadsPath = join(
      process.cwd(),
      '..',
      'uploads',
      'thumbnails',
      'course_thumbnails',
      filename
    )

    // Vérifier si le fichier existe
    if (!existsSync(phpUploadsPath)) {
      // Essayer avec un placeholder
      const placeholderPath = join(
        process.cwd(),
        '..',
        'uploads',
        'thumbnails',
        'course_thumbnails',
        'placeholder.png'
      )
      
      if (existsSync(placeholderPath)) {
        const file = await readFile(placeholderPath)
        return new NextResponse(file, {
          headers: {
            'Content-Type': 'image/png',
            'Cache-Control': 'public, max-age=31536000, immutable',
          },
        })
      }
      
      return new NextResponse('Image not found', { status: 404 })
    }

    // Lire le fichier
    const file = await readFile(phpUploadsPath)
    
    // Déterminer le type MIME
    const ext = filename.split('.').pop()?.toLowerCase()
    const contentType = 
      ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' :
      ext === 'png' ? 'image/png' :
      ext === 'gif' ? 'image/gif' :
      ext === 'webp' ? 'image/webp' :
      'image/jpeg'

    return new NextResponse(file, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch (error) {
    console.error('[API] Error serving course thumbnail:', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}
