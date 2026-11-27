// src/pages/CheckoutPage.tsx

import { useEffect, useLayoutEffect, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Card } from '@/components/ui'
import PageHeader from '@/components/layouts/PageHeader'
import { useCart } from '@/features/cart'
import { useCheckoutStore } from '@/features/checkout/store'
import {
  ShippingStep,
  PaymentStep,
  ReviewStep,
  ProgressSteps,
} from '@/features/checkout/components'
import type { CheckoutStep } from '@/features/checkout/types/checkout.types'
import { createOrder } from '@/features/orders'
import { ROUTES } from '@/routes/constants'
import { formatCurrency } from '@/utils'
import type { Address } from '@/features/user-account'
import type { CardDetails } from '@/features/payments/types/payment.types'

const STEPS: readonly CheckoutStep[] = ['shipping', 'payment', 'review']

const isCheckoutStep = (value: string | null): value is CheckoutStep =>
  STEPS.includes(value as CheckoutStep)

const CheckoutPage = () => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { items, subtotal, tax, discount, couponCode, clearCart } = useCart()
  const {
    shippingAddress,
    shippingMethod,
    paymentMethod,
    setStep,
    setShippingAddress,
    setShippingMethod,
    setPaymentMethod,
    setCardDetails,
    resetCheckout,
  } = useCheckoutStore()

  const [isPlacingOrder, setIsPlacingOrder] = useState(false)

  // State, not a ref: it must trigger a render and must stay true while the
  // confirmation navigation and the store reset happen. Once set, this page
  // stops syncing the URL and renders nothing.
  const [orderPlaced, setOrderPlaced] = useState(false)

  const isCartEmpty = items.length === 0

  // The step comes from the URL, so browser back and forward move between steps.
  const requestedParam = searchParams.get('step')
  const requestedStep: CheckoutStep = isCheckoutStep(requestedParam) ? requestedParam : 'shipping'

  // A step is only shown if the data for the earlier steps exists.
  const resolveStep = (): CheckoutStep => {
    if (!shippingAddress || !shippingMethod) return 'shipping'
    if (requestedStep === 'shipping') return 'shipping'
    if (!paymentMethod) return 'payment'
    return requestedStep
  }
  const step = resolveStep()

  // Keep the URL honest if it asks for a step the data can't support.
  // Skipped after an order and for an empty cart, so it can't overwrite the redirect.
  useEffect(() => {
    if (orderPlaced || isCartEmpty) return
    if (step !== requestedStep) {
      setSearchParams({ step }, { replace: true })
    }
  }, [orderPlaced, isCartEmpty, step, requestedStep, setSearchParams])

  // Keep the store's step in sync with what is shown
  useEffect(() => {
    setStep(step)
  }, [step, setStep])

  // Browser back/forward would otherwise restore the old scroll position.
  useEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => {
      window.history.scrollRestoration = previous
    }
  }, [])

  // Runs before paint on every URL step change, including browser back and forward
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [requestedParam])

  // Message for an empty cart. The redirect itself is handled by the render guard below.
  useEffect(() => {
    if (isCartEmpty && !orderPlaced) {
      toast.error('Your cart is empty', { id: 'cart-empty' })
    }
  }, [isCartEmpty, orderPlaced])

  // Adds a history entry, so the browser back button returns to the previous step
  const goToStep = (next: CheckoutStep) => {
    setSearchParams({ step: next })
  }

  const shippingCost = shippingMethod?.price || 0
  const displayTotal = subtotal + shippingCost + tax - discount

  // Header back link follows the step, so it never jumps straight to the cart from step 2 or 3
  const backTo =
    step === 'shipping' ? ROUTES.CART : `?step=${step === 'review' ? 'payment' : 'shipping'}`
  const backLabel =
    step === 'shipping' ? 'Back to Cart' : step === 'review' ? 'Back to Payment' : 'Back to Shipping'

  const handleShippingSubmit = (address: Address) => {
    setShippingAddress(address)
    toast.success('Shipping address saved', { id: 'shipping-saved' })
  }

  const handlePaymentSubmit = (method: 'card' | 'paypal' | 'cod', details?: CardDetails) => {
    setPaymentMethod(method)
    // Card data is only kept for card payments. Switching to COD or PayPal clears it.
    setCardDetails(method === 'card' && details ? details : null)
    goToStep('review')
    toast.success('Payment method saved', { id: 'payment-saved' })
  }

  const handlePlaceOrder = async () => {
    if (isPlacingOrder || !shippingAddress || !shippingMethod || !paymentMethod) return

    setIsPlacingOrder(true)
    try {
      // Simulated processing. Replace with the API call when Laravel is ready.
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const order = createOrder({
        items,
        shippingAddress,
        shippingMethod,
        paymentMethod,
        subtotal,
        shipping: shippingCost,
        tax,
        discount,
        couponCode,
      })

      // Set first, so the URL sync and the empty-cart guard stay off
      // while the store is reset below.
      setOrderPlaced(true)
      toast.success('Order placed successfully!')
      // replace: the checkout entry is swapped for the confirmation page
      navigate(ROUTES.ORDER_CONFIRMATION.replace(':orderId', order.id), { replace: true })
      clearCart()
      resetCheckout()
    } catch {
      toast.error('Could not place order. Please try again.')
      setIsPlacingOrder(false)
    }
  }

  // After an order, the confirmation page takes over: render nothing here.
  if (orderPlaced) {
    return null
  }

  // Empty cart with no order in progress: send the user to the cart
  if (isCartEmpty) {
    return <Navigate to={ROUTES.CART} replace />
  }

  return (
    <div className="min-h-screen page-background py-8">
      <div className="container-custom">
        <PageHeader title="Checkout" backTo={backTo} backLabel={backLabel} />

        <ProgressSteps currentStep={step} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              {step === 'shipping' && (
                <ShippingStep
                  shippingAddress={shippingAddress}
                  shippingMethod={shippingMethod}
                  onAddressSubmit={handleShippingSubmit}
                  onMethodSelect={setShippingMethod}
                  onNext={() => goToStep('payment')}
                  cartSubtotal={subtotal}
                />
              )}

              {step === 'payment' && (
                <PaymentStep
                  shippingMethod={shippingMethod}
                  initialPaymentMethod={paymentMethod}
                  onPaymentSubmit={handlePaymentSubmit}
                  onBack={() => goToStep('shipping')}
                />
              )}

              {step === 'review' && shippingAddress && shippingMethod && paymentMethod && (
                <ReviewStep
                  items={items}
                  subtotal={subtotal}
                  tax={tax}
                  discount={discount}
                  couponCode={couponCode}
                  shippingAddress={shippingAddress}
                  shippingMethod={shippingMethod}
                  paymentMethod={paymentMethod}
                  onPlaceOrder={handlePlaceOrder}
                  onBack={() => goToStep('payment')}
                  isProcessing={isPlacingOrder}
                />
              )}
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <h3 className="text-primary mb-4">Order Summary</h3>

              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.product.thumbnail}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-md border border-primary"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-primary truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-sm text-tertiary">Qty: {item.quantity}</p>
                      <p className="text-sm font-medium text-secondary">
                        {formatCurrency(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-primary pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-tertiary">Subtotal</span>
                  <span className="font-medium text-secondary">{formatCurrency(subtotal)}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-tertiary">Shipping</span>
                  <span className="font-medium text-secondary">
                    {shippingCost === 0 ? 'FREE' : formatCurrency(shippingCost)}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-tertiary">Tax</span>
                  <span className="font-medium text-secondary">{formatCurrency(tax)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-green-600 dark:text-green-500">
                      {couponCode && `Coupon (${couponCode})`}
                    </span>
                    <span className="font-medium text-green-600 dark:text-green-500">
                      -{formatCurrency(discount)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between pt-2 border-t border-primary">
                  <span className="font-semibold text-primary">Total</span>
                  <span className="font-bold text-xl text-primary">
                    {formatCurrency(displayTotal)}
                  </span>
                </div>
              </div>

              <div className="mt-6 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <p className="text-sm text-green-800 dark:text-green-200 text-center">
                  🔒 Secure checkout with encryption
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage