// src/features/orders/services/orderService.ts

import { STORAGE_KEYS } from '@/utils'
import type { CartItem } from '@/features/cart/types/cart.types'
import type { Order, OrderItem, OrderStatus, CreateOrderInput } from '../types/order.types'

const CANCELLABLE_STATUSES: readonly OrderStatus[] = ['pending', 'processing']

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const isOrder = (value: unknown): value is Order => {
  if (!isRecord(value) || !Array.isArray(value.items) || !isRecord(value.shippingAddress) || !isRecord(value.shippingMethod)) {
    return false
  }

  const { shippingAddress, shippingMethod } = value
  const validAddress = ['addressLine1', 'city', 'state', 'postalCode', 'country'].every(
    (key) => typeof shippingAddress[key] === 'string'
  )
  const validShippingMethod = ['id', 'name', 'description', 'estimatedDays'].every(
    (key) => typeof shippingMethod[key] === 'string'
  ) && typeof shippingMethod.price === 'number'

  return typeof value.id === 'string' &&
    value.items.every((item: unknown) =>
      isRecord(item) &&
      (typeof item.productId === 'string' || typeof item.productId === 'number') &&
      typeof item.name === 'string' &&
      typeof item.image === 'string' &&
      typeof item.price === 'number' &&
      typeof item.quantity === 'number'
    ) &&
    ['subtotal', 'shipping', 'tax', 'discount', 'total'].every((key) => typeof value[key] === 'number') &&
    ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'failed'].includes(String(value.status)) &&
    ['card', 'paypal', 'cod'].includes(String(value.paymentMethod)) &&
    validShippingMethod && validAddress && typeof value.createdAt === 'string'
}

const readOrders = (): Order[] => {
  const raw = localStorage.getItem(STORAGE_KEYS.ORDERS)
  if (!raw) return []

  const parsed: unknown = JSON.parse(raw)
  return Array.isArray(parsed) ? parsed.filter(isOrder) : []
}

const writeOrders = (orders: Order[]) => {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders))
}

const toOrderItem = (item: CartItem): OrderItem => ({
  productId: item.product.id,
  name: item.product.name,
  image: item.product.thumbnail,
  price: item.product.price,
  quantity: item.quantity,
})

export const canCancelOrder = (order: Order): boolean =>
  CANCELLABLE_STATUSES.includes(order.status)

export const createOrder = (input: CreateOrderInput): Order => {
  const order: Order = {
    id: String(Date.now()),
    items: input.items.map(toOrderItem),
    shippingAddress: input.shippingAddress,
    shippingMethod: input.shippingMethod,
    paymentMethod: input.paymentMethod,
    subtotal: input.subtotal,
    shipping: input.shipping,
    tax: input.tax,
    discount: input.discount,
    couponCode: input.couponCode,
    total: input.subtotal + input.shipping + input.tax - input.discount,
    status: 'pending',
    createdAt: new Date().toISOString(),
  }

  writeOrders([...readOrders(), order])
  return order
}

// Newest first
export const getOrders = (): Order[] => [...readOrders()].reverse()

export const getOrderById = (id: string): Order | null =>
  readOrders().find((o) => o.id === id) ?? null

export const cancelOrder = (id: string): Order | null => {
  const orders = readOrders()
  const target = orders.find((o) => o.id === id)

  if (!target || !canCancelOrder(target)) return null

  const updated: Order = { ...target, status: 'cancelled', updatedAt: new Date().toISOString() }
  writeOrders(orders.map((o) => (o.id === id ? updated : o)))
  return updated
}
