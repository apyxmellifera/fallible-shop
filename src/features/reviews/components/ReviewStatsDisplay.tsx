// src/features/reviews/components/ReviewStatsDisplay.tsx

import { Star } from 'lucide-react'
import type { ReviewStats } from '../types/review.types'

interface ReviewStatsDisplayProps {
  stats: ReviewStats | null
}

const ReviewStatsDisplay = ({ stats }: ReviewStatsDisplayProps) => {
  if (!stats) {
    return null
  }

  const ratingPercentages = Object.entries(stats.ratingDistribution).reduce<Record<number, number>>(
    (acc, [rating, count]) => {
      acc[Number(rating)] = Math.round((count / stats.totalReviews) * 100)
      return acc
    },
    {}
  )

  return (
    <div className="mb-8 min-w-0">
      <h2 className="text-primary mb-6">Customer Reviews</h2>

      {/* Stacked on phones, side by side from sm: up */}
      <div className="flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-8 pb-8 mb-8 border-b border-primary">
        {/* Overall rating */}
        <div className="flex flex-col items-center sm:items-start shrink-0">
          <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
            {stats.averageRating.toFixed(1)}
          </div>
          <div className="flex items-center gap-1 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                aria-hidden="true"
                className={`h-5 w-5 ${
                  i < Math.floor(stats.averageRating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'fill-gray-200 dark:fill-gray-700 text-gray-200 dark:text-gray-700'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-tertiary">
            Based on {stats.totalReviews} reviews
          </p>
        </div>

        {/* Rating distribution: min-w-0 lets the bars shrink instead of pushing the page wider */}
        <div className="flex-1 min-w-0 w-full space-y-2">
          {([5, 4, 3, 2, 1] as const).map((rating) => {
            const count = stats.ratingDistribution[rating] || 0
            const percentage = ratingPercentages[rating] || 0

            return (
              <div key={rating} className="flex items-center gap-3">
                {/* w-20 fits five small stars (about 68px) without spilling into the bar */}
                <div className="flex items-center gap-0.5 w-20 shrink-0" aria-label={`${rating} stars`}>
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      className="h-3 w-3 fill-yellow-400 text-yellow-400 shrink-0"
                    />
                  ))}
                </div>
                <div className="flex-1 min-w-0 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-tertiary w-10 shrink-0 text-right">
                  {count}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ReviewStatsDisplay
