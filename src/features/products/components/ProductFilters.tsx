// src/features/products/components/ProductFilters.tsx

import { X } from 'lucide-react'
import { Button, Card } from '@/components/ui'
import type { ProductFilters as Filters } from '../types'
import { PRICE_RANGES } from '../constants'

interface ProductFiltersProps {
  filters: Filters
  onFilterChange: <K extends keyof Filters>(key: K, value: Filters[K]) => void
  onClearFilters: () => void
  totalProducts: number
  /** Called once after a filter is picked. The mobile drawer uses it to close itself. */
  onAfterChange?: () => void
}

const ProductFilters = ({
  filters,
  onFilterChange,
  onClearFilters,
  totalProducts,
  onAfterChange,
}: ProductFiltersProps) => {
  const hasActiveFilters =
    filters.minPrice !== undefined ||
    filters.maxPrice !== undefined ||
    filters.inStock === true ||
    filters.rating !== undefined ||
    filters.onSale !== undefined

  return (
    <Card className="lg:sticky lg:top-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-primary">Filters</h2>
        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearFilters}
            aria-label="Clear all filters"
          >
            <X className="h-4 w-4 mr-1" aria-hidden="true" />
            Clear
          </Button>
        )}
      </div>

      <div className="space-y-6">
        {/* Price range */}
        <div>
          <h3 className="text-sm font-medium text-primary mb-3">Price Range</h3>
          <div className="space-y-2">
            {PRICE_RANGES.map((range) => {
              const min = filters.minPrice ?? 0
              const max = filters.maxPrice ?? Infinity
              const isSelected = min === range.min && max === range.max

              return (
                <label key={range.label} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="price-filter"
                    checked={isSelected}
                    onChange={() => {
                      onFilterChange('minPrice', range.min === 0 ? undefined : range.min)
                      onFilterChange('maxPrice', range.max === Infinity ? undefined : range.max)
                      onAfterChange?.()
                    }}
                    className="radio-base"
                  />
                  <span className="text-sm text-secondary">{range.label}</span>
                </label>
              )
            })}
          </div>
        </div>

        {/* Special offers */}
        <div>
          <h3 className="text-sm font-medium text-primary mb-3">Special Offers</h3>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.onSale || false}
              onChange={(e) => {
                onFilterChange('onSale', e.target.checked || undefined)
                onAfterChange?.()
              }}
              className="checkbox-base"
            />
            <span className="text-sm text-secondary">On Sale / Discounted</span>
          </label>
        </div>

        {/* Availability */}
        <div>
          <h3 className="text-sm font-medium text-primary mb-3">Availability</h3>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.inStock || false}
              onChange={(e) => {
                onFilterChange('inStock', e.target.checked || undefined)
                onAfterChange?.()
              }}
              className="checkbox-base"
            />
            <span className="text-sm text-secondary">In Stock Only</span>
          </label>
        </div>

        {/* Minimum rating */}
        <div>
          <h3 className="text-sm font-medium text-primary mb-3">Minimum Rating</h3>
          <div className="space-y-2">
            {[4.5, 4.0, 3.5, 3.0].map((rating) => (
              <label key={rating} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="rating-filter"
                  checked={filters.rating === rating}
                  onChange={() => {
                    onFilterChange('rating', rating)
                    onAfterChange?.()
                  }}
                  className="radio-base"
                />
                <span className="text-sm text-secondary">{rating} ★ & up</span>
              </label>
            ))}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="rating-filter"
                checked={!filters.rating}
                onChange={() => {
                  onFilterChange('rating', undefined)
                  onAfterChange?.()
                }}
                className="radio-base"
              />
              <span className="text-sm text-secondary">All Ratings</span>
            </label>
          </div>
        </div>

        {/* Results count */}
        <div className="pt-4 border-t border-primary">
          <p className="text-sm text-tertiary">
            Showing{' '}
            <span className="font-semibold text-primary">{totalProducts}</span>{' '}
            product{totalProducts !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
    </Card>
  )
}

export default ProductFilters