export type PaymentMethod = 'stripe' | 'paypal' | 'razorpay' | 'offline'

export interface Payment {
  id: string
  amount: number
  method: PaymentMethod
  status: 'pending' | 'completed' | 'failed'
}
