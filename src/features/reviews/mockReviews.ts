// src/features/reviews/mockReviews.ts

import type { Review, ReviewStats } from './types/review.types'
import type { User } from '@/features/user-account/types/user.types'

// Helper function to create a review user (with all required User fields)
const createReviewUser = (
  id: number,
  firstName: string,
  lastName: string,
  email: string
): User => ({
  id,
  firstName,
  lastName,
  fullName: `${firstName} ${lastName}`,
  email,
  role: 'customer',
  createdAt: '2023-01-01T00:00:00Z',
  updatedAt: '2023-01-01T00:00:00Z',
})

export const mockReviews: Record<number, Review[]> = {
  // iPhone 15 Pro Max reviews
  1: [
    {
      id: 1,
      productId: 1,
      user: createReviewUser(101, 'Sarah', 'Johnson', 'sarah.j@example.com'),
      rating: 5,
      title: 'Best iPhone yet!',
      comment: 'The titanium design feels premium and the camera system is incredible. Battery life easily gets me through a full day of heavy use. The A17 Pro chip handles everything I throw at it.',
      isVerifiedPurchase: true,
      helpfulCount: 47,
      createdAt: '2024-02-15T10:30:00Z',
      updatedAt: '2024-02-15T10:30:00Z',
    },
    {
      id: 2,
      productId: 1,
      user: createReviewUser(102, 'Michael', 'Chen', 'michael.c@example.com'),
      rating: 4,
      title: 'Great phone, minor heating issues',
      comment: 'Overall fantastic device. Camera is phenomenal and the screen is gorgeous. Only complaint is it gets a bit warm during intensive tasks like gaming or video recording.',
      isVerifiedPurchase: true,
      helpfulCount: 23,
      createdAt: '2024-02-10T14:20:00Z',
      updatedAt: '2024-02-10T14:20:00Z',
    },
    {
      id: 3,
      productId: 1,
      user: createReviewUser(103, 'Emily', 'Rodriguez', 'emily.r@example.com'),
      rating: 5,
      title: 'Perfect for photography',
      comment: 'As a photographer, this camera system is exactly what I needed. The 48MP main sensor and computational photography features are outstanding. ProRAW is a game-changer.',
      isVerifiedPurchase: true,
      helpfulCount: 56,
      createdAt: '2024-02-05T09:15:00Z',
      updatedAt: '2024-02-05T09:15:00Z',
    },
    {
      id: 4,
      productId: 1,
      user: createReviewUser(104, 'David', 'Kim', 'david.k@example.com'),
      rating: 4,
      title: 'Expensive but worth it',
      comment: 'Not gonna lie, it\'s pricey. But the build quality, performance, and ecosystem integration make it worth the investment if you can afford it.',
      isVerifiedPurchase: true,
      helpfulCount: 34,
      createdAt: '2024-01-28T16:45:00Z',
      updatedAt: '2024-01-28T16:45:00Z',
    },
  ],
  // Samsung Galaxy S24 Ultra reviews
  2: [
    {
      id: 5,
      productId: 2,
      user: createReviewUser(105, 'Jessica', 'Taylor', 'jessica.t@example.com'),
      rating: 5,
      title: 'S Pen is a game changer',
      comment: 'The S Pen functionality is incredible for note-taking and creative work. The 200MP camera takes stunning photos, and the AI features are actually useful unlike some gimmicks.',
      isVerifiedPurchase: true,
      helpfulCount: 42,
      createdAt: '2024-02-12T11:20:00Z',
      updatedAt: '2024-02-12T11:20:00Z',
    },
    {
      id: 6,
      productId: 2,
      user: createReviewUser(106, 'Robert', 'Martinez', 'robert.m@example.com'),
      rating: 5,
      title: 'Best Android phone available',
      comment: 'Switched from iPhone and haven\'t looked back. The customization options, S Pen, and camera quality are unmatched. One UI is clean and fast.',
      isVerifiedPurchase: true,
      helpfulCount: 38,
      createdAt: '2024-02-08T13:30:00Z',
      updatedAt: '2024-02-08T13:30:00Z',
    },
    {
      id: 7,
      productId: 2,
      user: createReviewUser(107, 'Amanda', 'Lee', 'amanda.l@example.com'),
      rating: 4,
      title: 'Powerful but heavy',
      comment: 'Amazing specs and performance. The only downside is the weight - it\'s noticeably heavier than other phones. But if you can handle that, it\'s the best Android flagship.',
      isVerifiedPurchase: true,
      helpfulCount: 29,
      createdAt: '2024-02-01T10:00:00Z',
      updatedAt: '2024-02-01T10:00:00Z',
    },
  ],
  // MacBook Pro M3 reviews
  3: [
    {
      id: 8,
      productId: 3,
      user: createReviewUser(108, 'Chris', 'Anderson', 'chris.a@example.com'),
      rating: 5,
      title: 'Perfect for video editing',
      comment: 'I edit 4K video daily and this machine handles it like a champ. Renders that took 30 minutes on my Intel Mac now take 5 minutes. Battery life is insane too.',
      isVerifiedPurchase: true,
      helpfulCount: 67,
      createdAt: '2024-02-14T15:20:00Z',
      updatedAt: '2024-02-14T15:20:00Z',
    },
    {
      id: 9,
      productId: 3,
      user: createReviewUser(109, 'Lisa', 'Wang', 'lisa.w@example.com'),
      rating: 5,
      title: 'Developer\'s dream machine',
      comment: 'Compiling large projects is blazing fast. Running multiple Docker containers, IDEs, and browsers simultaneously without any slowdown. M3 Pro is a beast.',
      isVerifiedPurchase: true,
      helpfulCount: 54,
      createdAt: '2024-02-09T09:45:00Z',
      updatedAt: '2024-02-09T09:45:00Z',
    },
  ],
}

// Generate review stats for each product
export const mockReviewStats: Record<number, ReviewStats> = {
  1: {
    averageRating: 4.8,
    totalReviews: 234,
    ratingDistribution: {
      5: 180,
      4: 40,
      3: 10,
      2: 3,
      1: 1,
    },
  },
  2: {
    averageRating: 4.7,
    totalReviews: 189,
    ratingDistribution: {
      5: 145,
      4: 35,
      3: 6,
      2: 2,
      1: 1,
    },
  },
  3: {
    averageRating: 4.9,
    totalReviews: 156,
    ratingDistribution: {
      5: 140,
      4: 12,
      3: 3,
      2: 1,
      1: 0,
    },
  },
}

// Helper to get reviews by product ID
export const getReviewsByProductId = (productId: number): Review[] => {
  return mockReviews[productId] || []
}

// Helper to get review stats by product ID
export const getReviewStatsByProductId = (productId: number): ReviewStats | null => {
  return mockReviewStats[productId] || null
}