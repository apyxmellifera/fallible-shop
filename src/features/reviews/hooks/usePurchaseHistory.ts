// src/features/reviews/hooks/usePurchaseHistory.ts

import { useAuth } from '@/features/auth'
import type { ID } from '@/types'

export const usePurchaseHistory = (productId: ID) => {
  const { user } = useAuth()

  // Mock: check if user purchased this product
  // In real app: fetch from API
  const hasPurchased = (): boolean => {
    if (!user) return false

    // Mock data - in real app, fetch from order history
    const purchasedProductIds = [1, 2, 3] // Example purchased products
    const numericProductId = typeof productId === 'number' ? productId : Number(productId)
    return Number.isFinite(numericProductId) && purchasedProductIds.includes(numericProductId)
  }

  return {
    hasPurchased: hasPurchased(),
    isLoading: false,
  }
}
