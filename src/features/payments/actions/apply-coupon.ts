'use server'

import { db } from '@/lib/db/connection'
import { handleServerAction, errorResult, successResult } from '@/lib/server-actions'
import { ServerActionResult } from '@/types/api'

/**
 * Server Action pour appliquer un coupon
 */
export async function applyCouponAction(
  couponCode: string,
  courseId: number
): Promise<ServerActionResult<{ discount: number; finalAmount: number; valid: boolean }>> {
  return handleServerAction(async () => {
    if (!couponCode) {
      return errorResult('Code coupon requis')
    }

    // Récupérer le cours
    const course = await db.course.findUnique({
      where: { id: courseId },
    })

    if (!course) {
      return errorResult('Cours non trouvé')
    }

    // Vérifier le coupon
    const coupon = await db.coupon.findFirst({
      where: {
        code: couponCode,
      },
    })

    if (!coupon) {
      return errorResult('Code coupon invalide')
    }

    // Vérifier l'expiration
    const now = Math.floor(Date.now() / 1000)
    if (coupon.expiryDate && coupon.expiryDate < now) {
      return errorResult('Ce coupon a expiré')
    }

    // Calculer la réduction
    const discountPercent = parseFloat(coupon.discountPercentage || '0')
    const originalAmount = course.price || 0
    const discount = (originalAmount * discountPercent) / 100
    const finalAmount = originalAmount - discount

    return successResult({
      discount,
      finalAmount,
      valid: true,
    }, 'Coupon appliqué avec succès')
  })
}
