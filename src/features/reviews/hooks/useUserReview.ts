// src/features/reviews/hooks/useUserReview.ts

import { useMemo } from 'react'
import { useAuth } from '@/features/auth'
import { getReviewsByProductId } from '../mockReviews'
import type { ID } from '@/types'
// import type { Review } from '@/types'

export const useUserReview = (productId: ID) => {
  const { user } = useAuth()

  const userReview = useMemo(() => {
    if (!user) return null

    const numericProductId = typeof productId === 'number' ? productId : Number(productId)
    if (!Number.isFinite(numericProductId)) return null
    const reviews = getReviewsByProductId(numericProductId)
    return reviews.find((review) => review.user.id === user.id) || null
  }, [productId, user])

  return {
    userReview,
    hasReviewed: !!userReview,
  }
}
