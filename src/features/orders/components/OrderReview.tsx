import { MapPin, Truck, CreditCard, CheckCircle } from 'lucide-react'
import { formatCurrency } from '@/utils'
import type { Address } from '@/features/user-account/types/address.types'
import type { ShippingMethod } from '@/features/shipping/types'
import type { CartItem } from '@/features/cart/types/cart.types'

interface OrderReviewProps {
  shippingAddress: Address
  shippingMethod: ShippingMethod
  paymentMethod: 'card' | 'paypal' | 'cod'
  items: CartItem[]
  subtotal: number
  shipping: number
  tax: number
  discount: number
  couponCode?: string
  total: number
}

const OrderReview = ({
  shippingAddress,
  shippingMethod,
  paymentMethod,
  items,
  subtotal,
  shipping,
  tax,
  discount,
  couponCode,
  total,
}: OrderReviewProps) => {
  const getPaymentLabel = () => {
    switch (paymentMethod) {
      case 'card':
        return 'Credit/Debit Card'
      case 'paypal':
        return 'PayPal'
      case 'cod':
        return 'Cash on Delivery'
      default:
        return paymentMethod
    }
  }

  return (
    <div className="space-y-6">
      {/* Order Items */}
      <div>
        <h3 className="text-primary mb-4 flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-500" />
          Order Items
        </h3>
        <div className="space-y-3 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-center">
              <div>
                <p className="font-medium text-primary">{item.product.name}</p>
                <p className="text-sm text-tertiary">Qty: {item.quantity}</p>
              </div>
              <p className="font-medium text-secondary">
                {formatCurrency(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Shipping Address */}
      <div>
        <h3 className="text-primary mb-4 flex items-center gap-2">
          <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-500" />
          Shipping Address
        </h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg text-sm text-secondary dark:text-gray-300">
          <p className="font-medium text-primary">{shippingAddress.fullName}</p>
          <p className="text-secondary dark:text-gray-300">{shippingAddress.addressLine1}</p>
          {shippingAddress.addressLine2 && (
            <p className="text-secondary dark:text-gray-300">{shippingAddress.addressLine2}</p>
          )}
          <p className="text-secondary dark:text-gray-300">
            {shippingAddress.city}, {shippingAddress.state} {shippingAddress.postalCode}
          </p>
          <p className="text-secondary dark:text-gray-300">{shippingAddress.country}</p>
          <p className="mt-2 font-medium text-secondary dark:text-gray-300">
            {shippingAddress.phone}
          </p>
        </div>
      </div>

      {/* Shipping Method */}
      <div>
        <h3 className="text-primary mb-4 flex items-center gap-2">
          <Truck className="h-5 w-5 text-orange-600 dark:text-orange-500" />
          Shipping Method
        </h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <p className="font-medium text-primary">{shippingMethod.name}</p>
          <p className="text-sm text-tertiary">{shippingMethod.estimatedDays}</p>
          <p className="font-medium text-secondary mt-2">
            {shippingMethod.price === 0 ? 'FREE' : formatCurrency(shippingMethod.price)}
          </p>
        </div>
      </div>

      {/* Payment Method */}
      <div>
        <h3 className="text-primary mb-4 flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-green-600 dark:text-green-500" />
          Payment Method
        </h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <p className="font-medium text-primary">{getPaymentLabel()}</p>
        </div>
      </div>

      {/* Price Summary */}
      <div>
        <h3 className="text-primary mb-4">Price Summary</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-tertiary">Subtotal</span>
            <span className="font-medium text-secondary">
              {formatCurrency(subtotal)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-tertiary">Shipping</span>
            <span className="font-medium text-secondary">
              {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-tertiary">Tax</span>
            <span className="font-medium text-secondary">{formatCurrency(tax)}</span>
          </div>

          {/* Discount */}
          {discount > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-green-600 dark:text-green-500 font-medium">
                {couponCode && `Coupon (${couponCode})`}
              </span>
              <span className="font-medium text-green-600 dark:text-green-500">
                -{formatCurrency(discount)}
              </span>
            </div>
          )}

          <div className="border-t border-primary pt-3 flex justify-between">
            <span className="font-semibold text-primary">Total</span>
            <span className="text-lg font-bold text-primary">
              {formatCurrency(total)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderReview
