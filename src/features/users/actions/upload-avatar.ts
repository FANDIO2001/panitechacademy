'use server'

import { handleServerAction, requireAuth, errorResult, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import { v4 as uuidv4 } from 'uuid'

/**
 * Server Action pour uploader un avatar
 */
export async function uploadAvatarAction(
  formData: FormData
): Promise<ServerActionResult<{ url: string }>> {
  return handleServerAction(async () => {
    // Vérifier l'authentification
    const { userId } = await requireAuth()

    const file = formData.get('file') as File | null
    if (!file) {
      return errorResult('Aucun fichier fourni')
    }

    // Vérifier le type de fichier
    if (!file.type.startsWith('image/')) {
      return errorResult('Le fichier doit être une image')
    }

    // Vérifier la taille (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return errorResult('Le fichier est trop volumineux (max 5MB)')
    }

    // TODO: Upload vers AWS S3
    // const s3Client = new S3Client({
    //   region: process.env.AWS_REGION,
    //   credentials: {
    //     accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    //     secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    //   },
    // })

    // const fileName = `${userId}/${uuidv4()}-${file.name}`
    // const buffer = Buffer.from(await file.arrayBuffer())

    // await s3Client.send(
    //   new PutObjectCommand({
    //     Bucket: process.env.AWS_S3_BUCKET!,
    //     Key: `avatars/${fileName}`,
    //     Body: buffer,
    //     ContentType: file.type,
    //   })
    // )

    // const url = `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/avatars/${fileName}`

    // Pour l'instant, retourner une URL placeholder
    const url = `/uploads/avatars/${userId}/${file.name}`

    // TODO: Mettre à jour l'URL de l'avatar dans la base de données
    // await db.user.update({
    //   where: { id: userId },
    //   data: { image: url },
    // })

    return successResult({ url }, 'Avatar uploadé avec succès')
  })
}
