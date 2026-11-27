// src/pages/OrderConfirmationPage.tsx

import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CheckCircle, Package, Truck, MapPin, Download, Trash2, CreditCard, Phone, MapPinIcon } from 'lucide-react'
import { Button, Card, Spinner, ConfirmDialog } from '@/components/ui'
import PageHeader from '@/components/layouts/PageHeader'
import { ROUTES } from '@/routes/constants'
import toast from 'react-hot-toast'
import { ORDER_STATUS } from '@/features/orders/constants'
import { generateInvoice } from '@/features/orders'
import { getOrderById, cancelOrder } from '@/features/orders'
import type { Order } from '@/features/orders/types/order.types'
import { 
  formatCurrency, 
  getPaymentMethodLabel,
} from '@/utils'

const OrderConfirmationPage = () => {
  const { orderId } = useParams<{ orderId: string }>()
  const navigate = useNavigate()
  const [order, setOrder] = useState<Order | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)

  useEffect(() => {
    setOrder(orderId ? getOrderById(orderId) : null)
    setIsLoading(false)
  }, [orderId])

  const canCancelOrder = order && 
    (order.status === ORDER_STATUS.PENDING || order.status === ORDER_STATUS.PROCESSING)

  const isShippedOrDelivered = order?.status === ORDER_STATUS.SHIPPED || order?.status === ORDER_STATUS.DELIVERED
  const isProcessingOrBeyond = order?.status === ORDER_STATUS.PROCESSING || isShippedOrDelivered

  const handleCancelOrder = async () => {
    if (!order) return

    setIsCancelling(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      const updatedOrder = orderId ? cancelOrder(orderId) : null
      if (!updatedOrder) throw new Error('Order cannot be cancelled')
      setOrder(updatedOrder)
      setIsConfirmOpen(false)

      toast.success('Order cancelled successfully')
    } catch {
      toast.error('Failed to cancel order')
    } finally {
      setIsCancelling(false)
    }
  }

  const handleDownloadInvoice = () => {
    if (!order) return

    try {
      toast.loading('Generating invoice...')
      generateInvoice(order)
      toast.dismiss()
      toast.success(`Invoice for order #${order.id} downloaded`)
    } catch (error) {
      console.error('PDF generation error:', error)
      toast.dismiss()
      toast.error('Failed to generate invoice. Please try again.')
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen page-background flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen page-background flex items-center justify-center">
        <Card className="max-w-md text-center">
          <h2 className="text-primary mb-2">Order Not Found</h2>
          <p className="text-tertiary mb-6">
            The order you're looking for doesn't exist or has been removed.
          </p>
          <Button variant="primary" onClick={() => navigate(ROUTES.SHOP)}>
            Continue Shopping
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen page-background py-8">
      <div className="container-custom">
        {/* Success Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
            <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-500" />
          </div>
          <PageHeader
            title="Order Confirmed!"
            description={
              <>
                <span className="text-lg text-secondary">
                  Thank you for your order. Your order number is{' '}
                  <span className="font-semibold text-primary">#{order.id}</span>
                </span>
                <span className="block text-sm text-tertiary mt-2">
                  A confirmation email has been sent to{' '}
                  <span className="font-medium text-secondary">{order.shippingAddress?.email}</span>
                </span>
              </>
            }
          />
        </div>

        {/* Order Timeline */}
        <Card className="mb-6">
          <h3 className="text-primary mb-4">Order Status</h3>
          <div className="flex items-center justify-between">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-2">
                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-500" />
              </div>
              <p className="text-xs font-medium text-primary">Order Placed</p>
            </div>
            <div className="flex-1 h-1 bg-brand mx-2" />
            <div className="flex flex-col items-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                  isProcessingOrBeyond
                    ? 'bg-green-100 dark:bg-green-900/30'
                    : 'bg-gray-100 dark:bg-gray-800'
                }`}
              >
                <Package
                  className={`h-6 w-6 ${
                    isProcessingOrBeyond
                      ? 'text-green-600 dark:text-green-500'
                      : 'text-tertiary'
                  }`}
                />
              </div>
              <p
                className={`text-xs font-medium ${
                  isProcessingOrBeyond
                    ? 'text-primary'
                    : 'text-tertiary'
                }`}
              >
                Processing
              </p>
            </div>
            <div className="flex-1 h-1 bg-brand mx-2" />
            <div className="flex flex-col items-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                  isShippedOrDelivered ? 'bg-green-100 dark:bg-green-900/30' : 'bg-gray-100 dark:bg-gray-800'
                }`}
              >
                <Truck
                  className={`h-6 w-6 ${
                    isShippedOrDelivered ? 'text-green-600 dark:text-green-500' : 'text-tertiary'
                  }`}
                />
              </div>
              <p
                className={`text-xs font-medium ${
                  isShippedOrDelivered ? 'text-primary' : 'text-tertiary'
                }`}
              >
                Shipped
              </p>
            </div>
            <div className="flex-1 h-1 bg-brand mx-2" />
            <div className="flex flex-col items-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                  order.status === ORDER_STATUS.DELIVERED ? 'bg-green-100 dark:bg-green-900/30' : 'bg-gray-100 dark:bg-gray-800'
                }`}
              >
                <MapPin
                  className={`h-6 w-6 ${order.status === ORDER_STATUS.DELIVERED ? 'text-green-600 dark:text-green-500' : 'text-tertiary'}`}
                />
              </div>
              <p
                className={`text-xs font-medium ${
                  order.status === ORDER_STATUS.DELIVERED ? 'text-primary' : 'text-tertiary'
                }`}
              >
                Delivered
              </p>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Shipping Address */}
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <MapPinIcon className="h-5 w-5 text-tertiary" />
              <h3 className="text-primary">Shipping Address</h3>
            </div>
            <div className="text-sm text-tertiary dark:text-gray-300 space-y-1">
              <p className="font-medium text-primary">{order.shippingAddress?.fullName}</p>
              <p className="text-secondary dark:text-gray-300">{order.shippingAddress?.addressLine1}</p>
              {order.shippingAddress?.addressLine2 && (
                <p className="text-secondary dark:text-gray-300">{order.shippingAddress.addressLine2}</p>
              )}
              <p className="text-secondary dark:text-gray-300">
                {order.shippingAddress?.city}, {order.shippingAddress?.state}{' '}
                {order.shippingAddress?.postalCode}
              </p>
              <p className="text-secondary dark:text-gray-300">{order.shippingAddress?.country}</p>
              <div className="flex items-center gap-2 pt-2">
                <Phone className="h-4 w-4" />
                <p className="text-secondary dark:text-gray-300">{order.shippingAddress?.phone}</p>
              </div>
            </div>
          </Card>

          {/* Payment & Shipping */}
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <CreditCard className="h-5 w-5 text-tertiary" />
              <h3 className="text-primary">Payment & Delivery</h3>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-tertiary">Payment Method</p>
                <p className="font-medium text-secondary">{getPaymentMethodLabel(order.paymentMethod)}</p>
              </div>
              <div>
                <p className="text-sm text-tertiary">Shipping Method</p>
                <p className="font-medium text-secondary">{order.shippingMethod?.name}</p>
                <p className="text-sm text-tertiary">
                  Estimated delivery: {order.shippingMethod?.estimatedDays}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Order Items */}
        <Card className="mb-6">
          <h3 className="text-primary mb-4">
            Order Items ({order.items?.length})
          </h3>
          <div className="space-y-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex gap-4 pb-4 border-b border-primary last:border-0 last:pb-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md border border-primary"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-primary">{item.name}</h4>
                  <p className="text-sm text-tertiary">Quantity: {item.quantity}</p>
                  <p className="text-sm font-medium text-secondary mt-1">
                    {formatCurrency(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Order Summary */}
        <Card className="mb-6">
          <h3 className="text-primary mb-4">Order Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-tertiary">Subtotal</span>
              <span className="font-medium text-secondary">{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-tertiary">Shipping</span>
              <span className="font-medium text-secondary">
                {order.shipping === 0 ? 'FREE' : formatCurrency(order.shipping)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-tertiary">Tax</span>
              <span className="font-medium text-secondary">{formatCurrency(order.tax)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-primary">
              <span className="font-semibold text-primary">Total</span>
              <span className="font-bold text-xl text-primary">{formatCurrency(order.total)}</span>
            </div>
          </div>
        </Card>

        {/* Status Banner */}
        {order.status === ORDER_STATUS.CANCELLED && (
          <Card className="my-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
            <p className="text-red-800 dark:text-red-200">
              <span className="font-semibold">Order Cancelled</span> - This order has been cancelled and cannot be
              modified.
            </p>
          </Card>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <Button variant="outline" onClick={handleDownloadInvoice} className="flex-1">
            <Download className="h-4 w-4 mr-2" />
            Download Invoice
          </Button>

          {canCancelOrder && (
            <Button
              variant="outline"
              onClick={() => setIsConfirmOpen(true)}
              className="flex-1 text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Cancel Order
            </Button>
          )}

          <Button variant="primary" onClick={() => navigate(ROUTES.SHOP)} className="flex-1">
            Continue Shopping
          </Button>
        </div>
      </div>

      {/* Cancel Order Dialog */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Cancel Order?"
        message={`Are you sure you want to cancel order #${order?.id}? You can only cancel orders that haven't shipped yet.`}
        confirmText="Cancel Order"
        cancelText="Keep Order"
        isDangerous={true}
        isLoading={isCancelling}
        onConfirm={handleCancelOrder}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </div>
  )
}

export default OrderConfirmationPage
