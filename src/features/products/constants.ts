import type { ProductSortOption } from './types'

/**
 * Product sorting options
 */
export const SORT_OPTIONS: Array<{ value: ProductSortOption; label: string }> = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
]

/**
 * Price range filters
 */
export const PRICE_RANGES = [
  { min: 0, max: Infinity, label: 'All Prices' },
  { min: 0, max: 500, label: 'Under $500' },
  { min: 500, max: 1000, label: '$500 - $1000' },
  { min: 1000, max: 2000, label: '$1000 - $2000' },
  { min: 2000, max: Infinity, label: 'Over $2000' },
]

/**
 * Products per page
 */
export const PRODUCTS_PER_PAGE: number = 12