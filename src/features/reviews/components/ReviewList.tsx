// src/features/reviews/components/ReviewList.tsx

import { Star, ThumbsUp } from 'lucide-react'
import type { Review } from '../types/review.types'

interface ReviewListProps {
  reviews: Review[]
}

const ReviewList = ({ reviews }: ReviewListProps) => {
  if (reviews.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-tertiary">
          No reviews yet. Be the first to review this product!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6 min-w-0">
      {reviews.map((review) => (
        <article key={review.id} className="border-b border-primary pb-6 last:border-0 min-w-0">
          {/* Name, badge, rating, and date wrap onto new lines instead of overflowing */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-2">
            <span className="font-semibold text-primary word-break-words">
              {review.user.firstName} {review.user.lastName}
            </span>
            {review.isVerifiedPurchase && (
              <span className="badge-success text-xs whitespace-nowrap">
                Verified Purchase
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-3">
            <div
              className="flex items-center"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  aria-hidden="true"
                  className={`h-4 w-4 ${
                    i < review.rating
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'fill-gray-200 dark:fill-gray-700 text-gray-200 dark:text-gray-700'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs sm:text-sm text-tertiary">
              {new Date(review.createdAt).toLocaleDateString()}
            </span>
          </div>

          <h4 className="font-semibold text-primary mb-2 word-break-words">{review.title}</h4>

          {/* Body matches the rest of the page's body text, not a larger size */}
          <p className="text-sm sm:text-base text-secondary mb-3 leading-relaxed word-break-words">
            {review.comment}
          </p>

          {review.helpfulCount > 0 && (
            <button
              type="button"
              className="inline-flex items-center gap-1.5 text-sm hover-link transition-colors"
            >
              <ThumbsUp className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{review.helpfulCount} people found this helpful</span>
            </button>
          )}
        </article>
      ))}
    </div>
  )
}

export default ReviewList