'use server'

import { db } from '@/lib/db/connection'
import { validateWithZod, handleServerAction, requireAuth, errorResult, successResult } from '@/lib/server-actions'
import { paymentSchema, type PaymentFormData } from '@/types/forms'
import { ServerActionResult } from '@/types/api'
import Stripe from 'stripe'

/**
 * Server Action pour créer une intention de paiement
 */
export async function createPaymentIntentAction(
  data: PaymentFormData
): Promise<ServerActionResult<{ clientSecret?: string; orderId?: string; paymentId: number }>> {
  return handleServerAction(async () => {
    // Vérifier l'authentification
    const { userId } = await requireAuth()

    // Validation
    const validation = validateWithZod(paymentSchema, data)
    if (!validation.success) {
      return errorResult(validation.error, validation.errors)
    }

    const { courseId, paymentMethod, couponCode } = validation.data

    // Récupérer le cours
    const course = await db.course.findUnique({
      where: { id: courseId },
    })

    if (!course) {
      return errorResult('Cours non trouvé')
    }

    // Vérifier si l'utilisateur est déjà inscrit
    const existingEnrollment = await db.enrol.findFirst({
      where: {
        userId,
        courseId,
      },
    })

    if (existingEnrollment) {
      return errorResult('Vous êtes déjà inscrit à ce cours')
    }

    // Calculer le montant
    let amount = course.price || 0
    let discount = 0

    // Appliquer le coupon si fourni
    if (couponCode) {
      const coupon = await db.coupon.findFirst({
        where: {
          code: couponCode,
          expiryDate: { gte: Math.floor(Date.now() / 1000) },
        },
      })

      if (coupon) {
        const discountPercent = parseFloat(coupon.discountPercentage || '0')
        discount = (amount * discountPercent) / 100
        amount = amount - discount
      }
    }

    // Créer le paiement selon la méthode
    if (paymentMethod === 'stripe') {
      // TODO: Implémenter avec Stripe
      // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
      // const paymentIntent = await stripe.paymentIntents.create({
      //   amount: Math.round(amount * 100), // Convertir en centimes
      //   currency: 'usd',
      //   metadata: {
      //     userId: userId.toString(),
      //     courseId: courseId.toString(),
      //   },
      // })

      // Créer l'enregistrement de paiement
      const payment = await db.payment.create({
        data: {
          userId,
          courseId,
          paymentType: 'stripe',
          amount,
          dateAdded: Math.floor(Date.now() / 1000),
          lastModified: Math.floor(Date.now() / 1000),
          coupon: couponCode || null,
          tax: 0,
          instructorPaymentStatus: 0,
        },
      })

      return successResult({
        clientSecret: 'placeholder_client_secret', // paymentIntent.client_secret,
        paymentId: payment.id,
      })
    } else if (paymentMethod === 'razorpay') {
      // TODO: Implémenter avec Razorpay
      const payment = await db.payment.create({
        data: {
          userId,
          courseId,
          paymentType: 'razorpay',
          amount,
          dateAdded: Math.floor(Date.now() / 1000),
          lastModified: Math.floor(Date.now() / 1000),
          coupon: couponCode || null,
          tax: 0,
          instructorPaymentStatus: 0,
        },
      })

      return successResult({
        orderId: 'placeholder_order_id',
        paymentId: payment.id,
      })
    }

    return errorResult('Méthode de paiement non supportée')
  })
}
