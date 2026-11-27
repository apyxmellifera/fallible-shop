// src/features/reviews/types.ts

import type { User } from '@/features/user-account'
import type { ID } from '@/types'

export interface ReviewFormData {
  title: string
  comment: string
  rating: number
}

export interface Review {
  id: ID
  productId: ID
  user: User
  title: string
  comment: string
  rating: number
  isVerifiedPurchase: boolean
  helpfulCount: number
  createdAt: string
  updatedAt: string
}

export interface ReviewStats {
  averageRating: number
  totalReviews: number
  ratingDistribution: {
    5: number
    4: number
    3: number
    2: number
    1: number
  }
}