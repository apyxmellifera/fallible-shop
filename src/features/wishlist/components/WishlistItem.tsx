// src/features/wishlist/components/WishlistItem.tsx

import { Link } from 'react-router-dom'
import { X, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui'
import { useCart } from '@/features/cart'
import { formatCurrency } from '@/utils'
import { buildRoute, ROUTES } from '@/routes/constants'
import type { Product } from '@/features/products/types'
import type { ID } from '@/types'

interface WishlistItemProps {
  product: Product
  onRemove: (productId: ID) => void
}

const WishlistItem = ({ product, onRemove }: WishlistItemProps) => {
  const { addToCart } = useCart()
  const productRoute = buildRoute(ROUTES.PRODUCT_DETAILS, { id: product.id })
  const hasDiscount =
    product.compareAtPrice !== undefined && product.compareAtPrice > product.price

  return (
    // Phones: details on top, actions below. From sm: up: details left, actions right.
    <div className="flex flex-col sm:flex-row gap-4 p-4 bg-white dark:bg-gray-900 border border-primary rounded-lg hover:shadow-md dark:hover:shadow-lg transition-shadow min-w-0">
      {/* Details */}
      <div className="flex gap-3 sm:gap-4 min-w-0 flex-1">
        <Link to={productRoute} className="shrink-0">
          <img
            src={product.thumbnail}
            alt={product.name}
            className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-md border border-primary"
          />
        </Link>

        <div className="min-w-0 flex-1">
          <Link to={productRoute} className="hover-link">
            <h3 className="text-sm sm:text-base font-medium text-primary line-clamp-2">
              {product.name}
            </h3>
          </Link>

          {product.brand && (
            <p className="text-xs sm:text-sm text-tertiary mt-1">{product.brand}</p>
          )}

          <div className="flex flex-wrap items-baseline gap-x-2 mt-2">
            <span className="price text-primary">{formatCurrency(product.price)}</span>
            {hasDiscount && (
              <span className="price-compare text-hint">
                {formatCurrency(product.compareAtPrice!)}
              </span>
            )}
          </div>

          <p
            className={`text-xs sm:text-sm mt-1 ${
              product.isInStock
                ? 'text-green-600 dark:text-green-500'
                : 'text-red-600 dark:text-red-500'
            }`}
          >
            {product.isInStock ? 'In Stock' : 'Out of Stock'}
          </p>
        </div>
      </div>

      {/* Actions: one row on phones, a column on the right from sm: up */}
      <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end sm:justify-start shrink-0">
        <Button
          variant="outline"
          size="sm"
          onClick={() => addToCart(product, 1)}
          disabled={!product.isInStock}
          className="whitespace-nowrap"
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          Add to Cart
        </Button>

        <button
          type="button"
          onClick={() => onRemove(product.id)}
          className="p-2 text-tertiary hover:text-red-600 dark:hover:text-red-500 transition-colors rounded-md"
          aria-label={`Remove ${product.name} from wishlist`}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default WishlistItem