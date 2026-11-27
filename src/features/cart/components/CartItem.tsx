// src/features/cart/components/CartItem.tsx

import { Trash2, Plus, Minus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui'
import { buildRoute, ROUTES } from '@/routes/constants'
import { formatCurrency } from '@/utils'
import type { CartItem as CartItemType } from '../types/cart.types'
import type { ID } from '@/types'


interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (itemId: ID, quantity: number) => void
  onRemove: (itemId: ID, productName: string) => void
}

const CartItem = ({ item, onUpdateQuantity, onRemove }: CartItemProps) => {
  const { product, quantity, price, subtotal } = item
  const productRoute = buildRoute(ROUTES.PRODUCT_DETAILS, { id: product.slug })

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      onUpdateQuantity(item.id, newQuantity)
    }
  }

  return (
    // min-w-0 lets this row shrink inside the cart card instead of pushing the page wider
    <div className="flex gap-3 sm:gap-4 py-4 border-b border-primary transition-colors min-w-0">
      {/* Image: smaller on phones so the text column keeps its width */}
      <Link to={productRoute} className="shrink-0">
        <img
          src={product.thumbnail}
          alt={product.name}
          className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg border border-primary transition-colors"
        />
      </Link>

      {/* Details: the text column takes whatever width the image leaves */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Name and line total. The total is the only price shown at the top,
            so the price no longer appears twice. */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link to={productRoute} className="hover-link">
              <h3 className="text-sm sm:text-base font-medium text-primary line-clamp-2">
                {product.name}
              </h3>
            </Link>
            {product.brand && (
              <p className="text-xs sm:text-sm text-tertiary mt-1">{product.brand}</p>
            )}
          </div>

          <p className="price text-primary shrink-0">
            {formatCurrency(subtotal)}
          </p>
        </div>

        {/* Unit price only when there is more than one, so the detail is not repeated */}
        {quantity > 1 && (
          <p className="text-xs text-tertiary mt-1">
            {formatCurrency(price)} each
          </p>
        )}

        {/* Controls sit on their own row below the text, so they never overlap */}
        <div className="mt-auto pt-3 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleQuantityChange(-1)}
              disabled={quantity <= 1}
              className="btn-outline btn-sm h-8 w-8 p-0 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="w-8 text-center text-sm font-semibold text-primary">
              {quantity}
            </span>

            <button
              type="button"
              onClick={() => handleQuantityChange(1)}
              disabled={quantity >= product.stock}
              className="btn-outline btn-sm h-8 w-8 p-0 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onRemove(item.id, product.name)}
            aria-label={`Remove ${product.name} from cart`}
            className="gap-1.5 whitespace-nowrap"
          >
            <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            Remove
          </Button>

          {quantity >= product.stock && (
            <span className="basis-full text-xs text-orange-600 dark:text-orange-500">
              Max stock reached
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default CartItem