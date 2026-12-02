import { describe, expect, it } from 'vitest'
import { calculateCart } from './store'
import type { CartItem } from './types/cart.types'

const itemWithSubtotal = (subtotal: number): CartItem =>
  ({ subtotal } as unknown) as CartItem

describe('calculateCart', () => {
  it('calculates subtotal, 8% tax, item count, and total for a cart below the free-shipping threshold', () => {
    const result = calculateCart([itemWithSubtotal(20), itemWithSubtotal(10)])

    expect(result).toEqual({
      itemCount: 2,
      subtotal: 30,
      tax: 2.4,
      shipping: 5.99,
      discount: 0,
      total: 38.39,
    })
  })

  it('waives shipping when the subtotal reaches the free-shipping threshold', () => {
    const result = calculateCart([itemWithSubtotal(50)])

    expect(result.shipping).toBe(0)
    expect(result.subtotal).toBe(50)
  })

  it('calculates a coupon discount and subtracts it from subtotal, shipping, and tax', () => {
    const result = calculateCart([itemWithSubtotal(100)], 'SAVE10')

    expect(result).toMatchObject({
      subtotal: 100,
      tax: 8,
      shipping: 0,
      discount: 10,
      total: 98,
    })
  })

  it('returns zero values for an empty cart', () => {
    expect(calculateCart([])).toEqual({
      itemCount: 0,
      subtotal: 0,
      tax: 0,
      shipping: 0,
      discount: 0,
      total: 0,
    })
  })
})
