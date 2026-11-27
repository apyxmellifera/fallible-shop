import type { Address } from '@/features/user-account'
import type { CartItem } from '@/features/cart/types/cart.types'
import type { CardDetails } from '@/features/payments/types/payment.types'
export type CheckoutStep = 'shipping' | 'payment' | 'review'

export interface ShippingMethod {
  id: string
  name: string
  description: string
  price: number
  estimatedDays: string
}

export interface CheckoutState {
  step: CheckoutStep
  shippingAddress: Address | null
  billingAddress: Address | null
  useSameAddress: boolean
  shippingMethod: ShippingMethod | null
  paymentMethod: 'card' | 'paypal' | 'cod' | null
  cardDetails: CardDetails | null
}


export interface OrderSummary {
  items: CartItem[]
  subtotal: number
  shipping: number
  tax: number
  discount: number
  total: number
}