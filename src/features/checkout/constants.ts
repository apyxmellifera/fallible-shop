import type { ShippingMethod } from './types/checkout.types'

export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: 'standard',
    name: 'Standard Shipping',
    description: 'Delivery in 5-7 business days',
    price: 5.99,
    estimatedDays: '5-7 days',
  },
  {
    id: 'express',
    name: 'Express Shipping',
    description: 'Delivery in 2-3 business days',
    price: 12.99,
    estimatedDays: '2-3 days',
  },
  {
    id: 'overnight',
    name: 'Overnight Shipping',
    description: 'Next business day delivery',
    price: 24.99,
    estimatedDays: '1 day',
  },
  {
    id: 'free',
    name: 'Free Standard Shipping',
    description: 'Free delivery in 7-10 business days (orders over $50)',
    price: 0,
    estimatedDays: '7-10 days',
  },
]