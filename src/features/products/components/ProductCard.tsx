// src/features/products/components/ProductCard.tsx

import { Link } from 'react-router-dom'
import { Star, Heart } from 'lucide-react'
import { useWishlist } from '@/features/wishlist'
import type { Product } from '../types'

export type ProductCardVariant = 'grid' | 'list'

interface ProductCardProps {
  product: Product
  variant?: ProductCardVariant
}

const ProductCard = ({ product, variant = 'grid' }: ProductCardProps) => {
  const { isInWishlist, toggleWishlist } = useWishlist()
  const isWishlisted = isInWishlist(product.id)
  const isList = variant === 'list'

  const hasDiscount =
    product.compareAtPrice !== undefined && product.compareAtPrice > product.price

  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100
      )
    : 0

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault()
    toggleWishlist(product)
  }

  return (
    <Link
      to={`/products/${product.id}`}
      // List mode lays the image and details side by side. Grid mode stacks them.
      className={`group card-base card-hover p-0 overflow-hidden ${
        isList ? 'flex flex-row' : ''
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden bg-gray-100 dark:bg-gray-800 ${
          isList ? 'w-28 sm:w-44 shrink-0 aspect-square' : 'aspect-square'
        }`}
      >
        <img
          src={product.thumbnail}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 sm:gap-2 max-w-[calc(100%-3.5rem)]">
          {hasDiscount && (
            <span className="badge-danger text-[10px] sm:text-xs">{discountPercentage}% OFF</span>
          )}
          {product.isFeatured && (
            <span className="badge-primary text-[10px] sm:text-xs">Featured</span>
          )}
          {product.isTrending && (
            <span className="badge-warning text-[10px] sm:text-xs">Trending</span>
          )}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlistClick}
          className={`absolute top-2 right-2 p-1.5 sm:p-2 rounded-full transition-all ${
            isWishlisted
              ? 'bg-red-600 dark:bg-red-700 text-white'
              : 'bg-white dark:bg-gray-700 text-tertiary hover:bg-red-600 dark:hover:bg-red-700 hover:text-white'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className={`h-4 w-4 sm:h-5 sm:w-5 ${isWishlisted ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Details */}
      <div className={`min-w-0 ${isList ? 'flex-1 p-3 sm:p-5' : 'p-3 sm:p-4'}`}>
        {product.brand && (
          <p className="text-[11px] sm:text-xs text-hint uppercase tracking-wide mb-1 truncate">
            {product.brand}
          </p>
        )}

        <h3
          className={`product-name text-primary mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ${
            isList ? 'line-clamp-2 sm:text-lg' : 'line-clamp-2'
          }`}
        >
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex flex-wrap items-center gap-x-1 mb-2 sm:mb-3">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                aria-hidden="true"
                className={`h-3 w-3 sm:h-4 sm:w-4 ${
                  i < Math.floor(product.rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'fill-gray-200 dark:fill-gray-700 text-gray-200 dark:text-gray-700'
                }`}
              />
            ))}
          </div>
          <span className="text-xs sm:text-sm text-tertiary">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="price text-primary">${product.price}</span>
          {hasDiscount && (
            <span className="price-compare text-hint">${product.compareAtPrice}</span>
          )}
        </div>

        {!product.isInStock && (
          <p className="text-xs sm:text-sm text-red-600 dark:text-red-500 mt-2">Out of Stock</p>
        )}

        {/* Short description: list view only, where there is room for it */}
        {isList && product.shortDescription && (
          <p className="hidden sm:block text-sm text-secondary mt-3 line-clamp-2">
            {product.shortDescription}
          </p>
        )}
      </div>
    </Link>
  )
}

export default ProductCard