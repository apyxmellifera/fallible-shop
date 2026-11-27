import type { Coupon } from './types/cart.types'

export const mockCoupons: Coupon[] = [
  {
    id: 1,
    code: 'SAVE10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderAmount: 50,
    usageCount: 0,
    usageLimit: 100,
    isActive: true,
  },
  {
    id: 2,
    code: 'FLAT20',
    discountType: 'fixed',
    discountValue: 20,
    minOrderAmount: 100,
    usageCount: 0,
    usageLimit: 50,
    isActive: true,
  },
  {
    id: 3,
    code: 'WELCOME5',
    discountType: 'percentage',
    discountValue: 5,
    usageCount: 0,
    usageLimit: 200,
    isActive: true,
  },
  {
    id: 4,
    code: 'SUMMER30',
    discountType: 'percentage',
    discountValue: 30,
    minOrderAmount: 200,
    maxDiscount: 50,
    usageCount: 0,
    usageLimit: 75,
    isActive: true,
  },
]