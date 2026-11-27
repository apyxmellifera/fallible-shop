// src/features/orders/types/order.types.ts

import type { ShippingMethod } from '@/features/checkout/types/checkout.types'
import type { CartItem } from '@/features/cart/types/cart.types'
import type { ID } from '@/types'


export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'failed'
export type PaymentMethod = 'card' | 'paypal' | 'cod'


export interface OrderItem {
  productId: ID
  name: string
  image: string
  price: number
  quantity: number
}

export interface OrderAddress {
  fullName?: string
  email?: string
  phone?: string
  street?: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface Order {
  id: string
  items: OrderItem[]
  subtotal: number
  shipping: number
  tax: number
  discount: number
  couponCode?: string
  total: number
  status: OrderStatus
  paymentMethod: PaymentMethod
  shippingMethod: ShippingMethod
  shippingAddress: OrderAddress
  createdAt: string
  updatedAt?: string
}

export interface CreateOrderInput {
  items: CartItem[]
  shippingAddress: OrderAddress
  shippingMethod: ShippingMethod
  paymentMethod: PaymentMethod
  subtotal: number
  shipping: number
  tax: number
  discount: number
  couponCode?: string
}