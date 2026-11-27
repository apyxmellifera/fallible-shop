// src/features/reviews/components/ReviewSection.tsx

import { useAuth } from '@/features/auth'
import { usePurchaseHistory } from '../hooks/usePurchaseHistory'
import { useUserReview } from '../hooks/useUserReview'
import { useReviews } from '../hooks/useReviews'
import ReviewStatsDisplay from './ReviewStatsDisplay'
import ReviewForm from './ReviewForm'
import ReviewList from './ReviewList'
import { getReviewStatsByProductId } from '../mockReviews'
import type { ID } from '@/types'

interface ReviewSectionProps {
  productId: ID
}

const ReviewSection = ({ productId }: ReviewSectionProps) => {
  const { isAuthenticated } = useAuth()
  const { hasPurchased } = usePurchaseHistory(productId)
  const { userReview, hasReviewed } = useUserReview(productId)
  const { reviews } = useReviews(productId)
  const numericProductId = typeof productId === 'number' ? productId : Number(productId)
  const stats = Number.isFinite(numericProductId)
    ? getReviewStatsByProductId(numericProductId)
    : null

  // This section already sits inside the product tab card, so it doesn't add its own
  // card padding. Only the form keeps a bordered box, with padding that shrinks on phones.
  return (
    <div className="space-y-8 min-w-0">
      {/* Stats: everyone sees this */}
      <ReviewStatsDisplay stats={stats} />

      {/* Reviews list: everyone sees this */}
      <div className="min-w-0">
        <h2 className="text-primary mb-6">
          Reviews ({reviews.length})
        </h2>
        <ReviewList reviews={reviews} />
      </div>

      {/* Review form: only authenticated users who purchased the product see this */}
      {isAuthenticated && hasPurchased && (
        <div className="card-bordered p-4 sm:p-6 min-w-0">
          <h2 className="text-primary mb-6">
            {hasReviewed ? 'Your Review' : 'Write a Review'}
          </h2>

          {hasReviewed && userReview ? (
            /* Existing review: read only */
            <div className="border border-primary rounded-lg p-4">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-semibold text-primary">Your Review</span>
                <span className="badge-success text-xs">✓ Verified Purchase</span>
              </div>

              <div className="flex items-center gap-1 mb-3" aria-label={`${userReview.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    aria-hidden="true"
                    className={
                      i < userReview.rating
                        ? 'text-yellow-400'
                        : 'text-gray-300 dark:text-gray-600'
                    }
                  >
                    ★
                  </span>
                ))}
              </div>

              <h4 className="font-semibold text-primary mb-2 wrap-break-words">
                {userReview.title}
              </h4>
              <p className="text-secondary wrap-break-words">{userReview.comment}</p>
            </div>
          ) : (
            /* New review form */
            <ReviewForm
              productId={productId}
              onSubmit={async (data) => {
                console.log('Review submitted:', data)
                // Handle submission
              }}
            />
          )}
        </div>
      )}
    </div>
  )
}

export default ReviewSection
