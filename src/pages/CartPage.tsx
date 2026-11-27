// src/pages/CartPage.tsx

import { useState } from 'react'
import { Button, ConfirmDialog } from '@/components/ui'
import PageHeader from '@/components/layouts/PageHeader'
import { useCart } from '@/features/cart'
import { CartItem, CartSummary, CartEmpty } from '@/features/cart/components'
import { ROUTES } from '@/routes/constants'

const CartPage = () => {
  const {
    items,
    itemCount,
    subtotal,
    tax,
    shipping,
    total,
    isEmpty,
    changeQuantity,
    removeFromCart,
    clearCartWithToast,
  } = useCart()

  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  const handleConfirmClear = () => {
    clearCartWithToast()
    setIsConfirmOpen(false)
  }

  return (
    <div className="min-h-screen page-background">
      {/* Header */}
      <div className="page-header border-primary">
        <div className="container-custom py-6 sm:py-8">
          <PageHeader
            title="Shopping Cart"
            description={
              isEmpty
                ? 'Your cart is empty'
                : `${itemCount} item${itemCount !== 1 ? 's' : ''} in your cart`
            }
            backTo={ROUTES.SHOP}
            backLabel="Continue Shopping"
            action={
              !isEmpty ? (
                <Button
                  variant="outline"
                  onClick={() => setIsConfirmOpen(true)}
                  className="w-full sm:w-auto"
                >
                  Clear Cart
                </Button>
              ) : undefined
            }
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="container-custom py-8">
        {isEmpty ? (
          <CartEmpty />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="card-base">
                <h2 className="text-xl font-semibold text-primary mb-4">
                  Cart Items ({itemCount})
                </h2>

                <div className="divider-primary">
                  {items.map((item) => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onUpdateQuantity={changeQuantity}
                      onRemove={removeFromCart}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <CartSummary
                subtotal={subtotal}
                tax={tax}
                shipping={shipping}
                total={total}
              />
            </div>
          </div>
        )}
      </div>

      {/* Confirm Clear Dialog */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Clear Cart?"
        message="Are you sure you want to remove all items from your cart? This action cannot be undone."
        confirmText="Clear Cart"
        cancelText="Keep Items"
        isDangerous={true}
        onConfirm={handleConfirmClear}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </div>
  )
}

export default CartPage
