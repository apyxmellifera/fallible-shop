import { describe, it, expect, beforeEach } from 'vitest'
import {
  createOrder,
  getOrders,
  getOrderById,
  cancelOrder,
  canCancelOrder,
} from '@/features/orders'
import type { CartItem } from '@/features/cart/types/cart.types'
import type { Product } from '@/features/products/types'
import type { Order, OrderAddress } from '@/features/orders'

const product = {
  id: 1,
  slug: 'pixel-8',
  name: 'Google Pixel 8 Pro',
  price: 999,
  thumbnail: '/pixel.jpg',
  stock: 10,
} as unknown as Product

const cartItem = (quantity: number): CartItem =>
  ({
    id: `1-${quantity}`,
    product,
    quantity,
    price: 999,
    subtotal: 999 * quantity,
  }) as unknown as CartItem

const address: OrderAddress = {
  fullName: 'Test User',
  email: 'test@example.com',
  addressLine1: '1 Test Street',
  city: 'Lagos',
  state: 'Lagos',
  postalCode: '100001',
  country: 'Nigeria',
}

const shippingMethod = {
  id: 'free',
  name: 'Free Standard Shipping',
  description: '7-10 days',
  price: 0,
  estimatedDays: '7-10 days',
} as unknown as Order['shippingMethod']

const input = (quantity = 1) => ({
  items: [cartItem(quantity)],
  shippingAddress: address,
  shippingMethod,
  paymentMethod: 'cod' as const,
  subtotal: 999 * quantity,
  shipping: 0,
  tax: 0,
  discount: 0,
})

describe('orderService', () => {
  beforeEach(() => localStorage.clear())

  it('creates a pending order and persists it', () => {
    const order = createOrder(input())
    expect(order.status).toBe('pending')
    expect(getOrderById(order.id)?.id).toBe(order.id)
  })

  it('snapshots name, image and price at purchase time', () => {
    const order = createOrder(input(2))
    expect(order.items[0]).toMatchObject({
      name: 'Google Pixel 8 Pro',
      image: '/pixel.jpg',
      price: 999,
      quantity: 2,
    })
  })

  it('computes total as subtotal + shipping + tax - discount', () => {
    const order = createOrder({ ...input(1), shipping: 50, tax: 80, discount: 30 })
    expect(order.total).toBe(999 + 50 + 80 - 30)
  })

  it('returns orders newest first', () => {
    const first = createOrder(input())
    const second = createOrder(input())
    expect(getOrders().map((o) => o.id)).toEqual([second.id, first.id])
  })

  it('cancels a pending order and refuses a shipped one', () => {
    const order = createOrder(input())
    expect(cancelOrder(order.id)?.status).toBe('cancelled')

    const shipped = { ...createOrder(input()), status: 'shipped' as const }
    localStorage.setItem('orders', JSON.stringify([shipped]))
    expect(canCancelOrder(shipped)).toBe(false)
    expect(cancelOrder(shipped.id)).toBeNull()
  })
})