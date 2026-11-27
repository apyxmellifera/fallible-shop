// src/features/reviews/constants.ts

export const REVIEW_MESSAGES = {
  SUBMITTED: 'Review submitted successfully!',
  SUBMIT_ERROR: 'Failed to submit review',
  DELETE_SUCCESS: 'Review deleted successfully',
  DELETE_ERROR: 'Failed to delete review',
} as const

export const REVIEW_VALIDATION_RULES = {
  MIN_TITLE_LENGTH: 3,
  MAX_TITLE_LENGTH: 100,
  MIN_COMMENT_LENGTH: 10,
  MAX_COMMENT_LENGTH: 5000,
  MIN_RATING: 1,
  MAX_RATING: 5,
} as const

export const REVIEW_VALIDATION_MESSAGES = {
  TITLE_TOO_SHORT: `Title must be at least ${REVIEW_VALIDATION_RULES.MIN_TITLE_LENGTH} characters`,
  TITLE_TOO_LONG: `Title must not exceed ${REVIEW_VALIDATION_RULES.MAX_TITLE_LENGTH} characters`,
  COMMENT_TOO_SHORT: `Review must be at least ${REVIEW_VALIDATION_RULES.MIN_COMMENT_LENGTH} characters`,
  COMMENT_TOO_LONG: `Review must not exceed ${REVIEW_VALIDATION_RULES.MAX_COMMENT_LENGTH} characters`,
  RATING_REQUIRED: 'Please select a rating',
  RATING_INVALID: 'Rating must be between 1 and 5',
} as const