// src/features/reviews/utils/validators.ts

import { z } from 'zod'
import { REVIEW_VALIDATION_RULES, REVIEW_VALIDATION_MESSAGES } from '../constants'

export const reviewSchema = z.object({
  title: z
    .string()
    .min(
      REVIEW_VALIDATION_RULES.MIN_TITLE_LENGTH,
      REVIEW_VALIDATION_MESSAGES.TITLE_TOO_SHORT
    )
    .max(
      REVIEW_VALIDATION_RULES.MAX_TITLE_LENGTH,
      REVIEW_VALIDATION_MESSAGES.TITLE_TOO_LONG
    ),
  comment: z
    .string()
    .min(
      REVIEW_VALIDATION_RULES.MIN_COMMENT_LENGTH,
      REVIEW_VALIDATION_MESSAGES.COMMENT_TOO_SHORT
    )
    .max(
      REVIEW_VALIDATION_RULES.MAX_COMMENT_LENGTH,
      REVIEW_VALIDATION_MESSAGES.COMMENT_TOO_LONG
    ),
  rating: z
    .number()
    .min(
      REVIEW_VALIDATION_RULES.MIN_RATING,
      REVIEW_VALIDATION_MESSAGES.RATING_REQUIRED
    )
    .max(
      REVIEW_VALIDATION_RULES.MAX_RATING,
      REVIEW_VALIDATION_MESSAGES.RATING_INVALID
    ),
})

export type ReviewFormData = z.infer<typeof reviewSchema>