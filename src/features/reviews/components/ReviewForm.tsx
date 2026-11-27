// src/features/reviews/components/ReviewForm.tsx

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Star } from 'lucide-react'
import { Button, Input } from '@/components/ui'
import { reviewSchema, type ReviewFormData } from '../utils/validators'
import type { ID } from '@/types'

interface ReviewFormProps {
  productId: ID
  onSubmit: (data: ReviewFormData) => Promise<void>
  onCancel?: () => void
}

const ReviewForm = ({ onSubmit, onCancel }: ReviewFormProps) => {
  const [hoveredRating, setHoveredRating] = useState(0)
  const [selectedRating, setSelectedRating] = useState(0)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
  })

  const handleRatingClick = (rating: number) => {
    setSelectedRating(rating)
    setValue('rating', rating)
  }

  const handleFormSubmit = async (data: ReviewFormData) => {
    await onSubmit(data)
  }

  return (
    // No card-base here: ReviewSection already provides the bordered box.
    // Removing it stops the nested border, shadow, and padding that narrowed the fields.
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5 min-w-0">
      {/* Rating */}
      <div>
        <span className="form-label block">
          Your Rating{' '}
          <span className="text-red-600 dark:text-red-500" aria-label="required">
            *
          </span>
        </span>
        {/* Stars are 28px on phones so five fit in a narrow box, 32px from sm: up */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleRatingClick(i + 1)}
              onMouseEnter={() => setHoveredRating(i + 1)}
              onMouseLeave={() => setHoveredRating(0)}
              className="p-0.5 transition-transform hover:scale-110 rounded-full"
              aria-label={`Rate ${i + 1} stars`}
            >
              <Star
                aria-hidden="true"
                className={`h-7 w-7 sm:h-8 sm:w-8 transition-colors ${
                  i < (hoveredRating || selectedRating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'fill-gray-200 dark:fill-gray-700 text-gray-200 dark:text-gray-700'
                }`}
              />
            </button>
          ))}
        </div>
        {errors.rating && (
          <p className="input-text-error" role="alert">
            {errors.rating.message}
          </p>
        )}
      </div>

      {/* Title */}
      <Input
        label="Review Title"
        id="title"
        {...register('title')}
        error={errors.title?.message}
        placeholder="Sum up your experience"
        required
      />

      {/* Comment */}
      <div>
        <label htmlFor="comment" className="form-label">
          Your Review{' '}
          <span className="text-red-600 dark:text-red-500" aria-label="required">
            *
          </span>
        </label>
        <textarea
          id="comment"
          {...register('comment')}
          rows={4}
          className={`input w-full resize-none transition-colors ${
            errors.comment
              ? 'border-red-500 dark:border-red-600 focus:ring-red-500 dark:focus:ring-red-600'
              : ''
          }`}
          placeholder="Share your thoughts about this product"
          required
          aria-invalid={!!errors.comment}
          aria-describedby={errors.comment ? 'comment-error' : undefined}
        />
        {errors.comment && (
          <p id="comment-error" className="input-text-error" role="alert">
            {errors.comment.message}
          </p>
        )}
      </div>

      {/* Actions: stacked on phones so each button has full width and its label stays on one line */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          className="w-full sm:flex-1"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Review'}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}

export default ReviewForm
