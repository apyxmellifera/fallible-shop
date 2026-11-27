// src/pages/WishlistPage.tsx

import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Button, Card, ConfirmDialog } from '@/components/ui'
import PageHeader from '@/components/layouts/PageHeader'
import { useWishlist } from '@/features/wishlist'
import { WishlistItem, WishlistEmpty } from '@/features/wishlist/components'
import { ROUTES } from '@/routes/constants'
import { formatCurrency } from '@/utils'

const WishlistPage = () => {
  const { items, itemCount, removeFromWishlist, clearWishlist } = useWishlist()
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  const wishlistTotal = items.reduce((sum, product) => sum + product.price, 0)

  const description =
    itemCount === 0
      ? 'No items in your wishlist'
      : `${itemCount} ${itemCount === 1 ? 'item' : 'items'} saved`

  return (
    <div className="min-h-screen page-background py-8">
      <div className="container-custom">
        <PageHeader
          title="My Wishlist"
          backTo={ROUTES.SHOP}
          backLabel="Back to Shop"
          description={description}
          meta={itemCount > 0 ? `Total value: ${formatCurrency(wishlistTotal)}` : undefined}
          action={
            itemCount > 0 ? (
              <Button
                variant="outline"
                onClick={() => setIsConfirmOpen(true)}
                className="w-full sm:w-auto text-red-600 dark:text-red-500 hover:text-red-700 dark:hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Clear Wishlist
              </Button>
            ) : undefined
          }
        />

        {itemCount === 0 ? (
          <Card>
            <WishlistEmpty />
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {items.map((product) => (
              <WishlistItem
                key={product.id}
                product={product}
                onRemove={removeFromWishlist}
              />
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Clear Wishlist?"
        message="Are you sure you want to remove all items from your wishlist? This action cannot be undone."
        confirmText="Clear Wishlist"
        cancelText="Keep Items"
        isDangerous={true}
        onConfirm={() => {
          clearWishlist()
          setIsConfirmOpen(false)
        }}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </div>
  )
}

export default WishlistPage