// src/features/reviews/hooks/useReviews.ts

import { useMemo } from 'react'
import type { ID } from '@/types'
import { getReviewsByProductId, getReviewStatsByProductId } from '../mockReviews'

interface UseReviewsOptions {
  sortBy?: 'helpful' | 'newest' | 'oldest' | 'highest' | 'lowest'
}

export const useReviews = (productId: ID, options: UseReviewsOptions = {}) => {
  const { sortBy = 'newest' } = options
  const numericProductId = typeof productId === 'number' ? productId : Number(productId)
  const validProductId = Number.isFinite(numericProductId) ? numericProductId : null

  const reviews = useMemo(() => {
    const reviewList = validProductId === null ? [] : getReviewsByProductId(validProductId)

    // Sort reviews
    switch (sortBy) {
      case 'helpful':
        return [...reviewList].sort((a, b) => b.helpfulCount - a.helpfulCount)
      case 'newest':
        return [...reviewList].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
      case 'oldest':
        return [...reviewList].sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        )
      case 'highest':
        return [...reviewList].sort((a, b) => b.rating - a.rating)
      case 'lowest':
        return [...reviewList].sort((a, b) => a.rating - b.rating)
      default:
        return reviewList
    }
  }, [validProductId, sortBy])

  const stats = useMemo(() => {
    return validProductId === null ? null : getReviewStatsByProductId(validProductId)
  }, [validProductId])

  return {
    reviews,
    stats,
    totalReviews: reviews.length,
    averageRating: stats?.averageRating ?? 0,
  }
}
