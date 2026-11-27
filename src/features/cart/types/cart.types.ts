// src/features/cart/types.ts

import type { Product} from '@/features/products/types'
import type { ID } from '@/types/common.types'

export interface CartItem {
  id: ID
  product: Product
  quantity: number
  price: number
  subtotal: number
}

export interface Cart {
  items: CartItem[]
  itemCount: number
  subtotal: number
  tax: number
  shipping: number
  discount: number
  total: number
  couponCode?: string
}

export interface Coupon {
  id: ID
  code: string
  discountType: 'percentage' | 'fixed'
  discountValue: number
  minOrderAmount?: number
  maxDiscount?: number
  expiresAt?: string
  usageLimit?: number
  usageCount: number
  isActive: boolean
}