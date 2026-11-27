// src/features/cart/components/CartSummary.tsx

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input } from '@/components/ui'
import { Truck, X, Check } from 'lucide-react'
import { ROUTES } from '@/routes/constants'
import { formatCurrency } from '@/utils'
import { useCartStore } from '../store'
import { mockCoupons } from '../mockCoupons'
import { SHIPPING_THRESHOLD } from '../constants'
import toast from 'react-hot-toast'

interface CartSummaryProps {
  subtotal: number
  tax: number
  shipping: number
  total: number
  discount?: number
  couponCode?: string
}

const CartSummary = ({
  subtotal,
  tax,
  shipping,
  total,
  discount = 0,
  couponCode,
}: CartSummaryProps) => {
  const navigate = useNavigate()
  const { applyCoupon, removeCoupon } = useCartStore()
  const [couponInput, setCouponInput] = useState('')
  const [showCouponList, setShowCouponList] = useState(false)

  const freeShippingRemaining = Math.max(0, SHIPPING_THRESHOLD - subtotal)
  const hasFreeShipping = subtotal >= SHIPPING_THRESHOLD

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) {
      toast.error('Please enter a coupon code')
      return
    }

    const coupon = mockCoupons.find(
      (c) => c.code.toUpperCase() === couponInput.toUpperCase() && c.isActive
    )

    if (!coupon) {
      toast.error('Invalid or inactive coupon code')
      return
    }

    if (coupon.minOrderAmount && subtotal < coupon.minOrderAmount) {
      toast.error(`Minimum order amount is ${formatCurrency(coupon.minOrderAmount)}`)
      return
    }

    applyCoupon(couponInput)
    setCouponInput('')
    setShowCouponList(false)
    toast.success(`Coupon ${coupon.code} applied!`)
  }

  const handleRemoveCoupon = () => {
    removeCoupon()
    setCouponInput('')
    toast.success('Coupon removed')
  }

  const handleCheckout = () => {
    navigate(ROUTES.CHECKOUT)
  }

  return (
    <div className="card-base sticky top-4">
      <h2 className="text-xl font-semibold text-primary mb-6">
        Order Summary
      </h2>

      {/* Free Shipping Progress */}
      {!hasFreeShipping && (
        <div className="mb-6 p-4 alert-info rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Truck className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <p className="text-sm font-medium">
              Add {formatCurrency(freeShippingRemaining)} more for FREE shipping!
            </p>
          </div>
          <div className="w-full bg-blue-200 dark:bg-blue-900 rounded-full h-2 transition-colors">
            <div
              className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min((subtotal / SHIPPING_THRESHOLD) * 100, 100)}%` }}
            />
          </div>
        </div>
      )}

      {hasFreeShipping && (
        <div className="mb-6 p-4 alert-success rounded-lg">
          <div className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-green-600 dark:text-green-400" />
            <p className="text-sm font-medium">
              You qualify for FREE shipping! 🎉
            </p>
          </div>
        </div>
      )}

      {/* Coupon Section */}
      <div className="mb-6 p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 transition-colors">
        <p className="text-sm font-medium text-purple-900 dark:text-purple-200 mb-3">
          Apply Coupon Code
        </p>

        {couponCode ? (
          <div className="flex items-center justify-between bg-purple-100 dark:bg-purple-900 p-3 rounded transition-colors">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
              <span className="font-semibold text-purple-900 dark:text-purple-100">
                {couponCode}
              </span>
            </div>
            <button
              onClick={handleRemoveCoupon}
              className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
              aria-label="Remove coupon"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Enter coupon code"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                onKeyPress={(e) => e.key === 'Enter' && handleApplyCoupon()}
                className="flex-1"
              />
              <Button variant="outline" size="sm" onClick={handleApplyCoupon}>
                Apply
              </Button>
            </div>

            <button
              onClick={() => setShowCouponList(!showCouponList)}
              className="text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium transition-colors"
            >
              {showCouponList ? 'Hide' : 'View'} available coupons
            </button>

            {showCouponList && (
              <div className="page-section p-3 rounded border border-purple-200 dark:border-purple-800 space-y-2 max-h-40 overflow-y-auto transition-colors">
                {mockCoupons
                  .filter((c) => c.isActive)
                  .map((coupon) => (
                    <button
                      key={coupon.id}
                      onClick={() => {
                        setCouponInput(coupon.code)
                        applyCoupon(coupon.code)
                        setShowCouponList(false)
                        toast.success(`Coupon ${coupon.code} applied!`)
                      }}
                      className="w-full text-left p-2 hover-bg-light rounded text-sm border border-purple-100 dark:border-gray-700 transition-colors"
                    >
                      <div className="font-medium text-purple-900 dark:text-purple-100">
                        {coupon.code}
                      </div>
                      <div className="text-xs text-purple-600 dark:text-purple-400">
                        {coupon.discountType === 'percentage'
                          ? `${coupon.discountValue}% off`
                          : `${formatCurrency(coupon.discountValue)} off`}
                        {coupon.minOrderAmount &&
                          ` • Min: ${formatCurrency(coupon.minOrderAmount)}`}
                      </div>
                    </button>
                  ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Price Breakdown */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-tertiary">Subtotal</span>
          <span className="font-medium text-primary">
            {formatCurrency(subtotal)}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-tertiary">Shipping</span>
          <span className="font-medium text-primary">
            {hasFreeShipping ? (
              <span className="text-green-600 dark:text-green-400 font-semibold">FREE</span>
            ) : (
              formatCurrency(shipping)
            )}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-tertiary">Tax</span>
          <span className="font-medium text-primary">
            {formatCurrency(tax)}
          </span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-green-600 dark:text-green-400 font-medium">Discount</span>
            <span className="font-medium text-green-600 dark:text-green-400">
              -{formatCurrency(discount)}
            </span>
          </div>
        )}

        <div className="flex justify-between pt-3 border-t border-primary">
          <span className="text-lg font-semibold text-primary">Total</span>
          <span className="text-lg font-bold text-primary">
            {formatCurrency(total)}
          </span>
        </div>
      </div>

      {/* Checkout Button */}
      <Button
        variant="primary"
        size="lg"
        className="w-full"
        onClick={handleCheckout}
      >
        Proceed to Checkout
      </Button>

      <p className="text-xs text-hint text-center mt-4">
        Taxes calculated at checkout
      </p>
    </div>
  )
}

export default CartSummary