// src/pages/OrdersPage.tsx

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Package, Truck, CheckCircle, Eye } from 'lucide-react'
import { Button, Card } from '@/components/ui'
import PageHeader from '@/components/layouts/PageHeader'
import { ROUTES, buildRoute } from '@/routes/constants'
import { formatCurrency, formatDate } from '@/utils'
import { ORDER_STATUS } from '@/features/orders/constants'
import { getOrders } from '@/features/orders'
import type { Order, OrderItem } from '@/features/orders'

const OrdersPage = () => {
  const [orders] = useState<Order[]>(getOrders)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case ORDER_STATUS.DELIVERED:
        return <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-500" />
      case ORDER_STATUS.SHIPPED:
        return <Truck className="h-5 w-5 text-blue-600 dark:text-blue-500" />
      default:
        return <Package className="h-5 w-5 text-tertiary" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case ORDER_STATUS.DELIVERED:
        return 'text-green-700 dark:text-green-200 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
      case ORDER_STATUS.SHIPPED:
        return 'text-blue-700 dark:text-blue-200 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
      case ORDER_STATUS.PROCESSING:
        return 'text-yellow-700 dark:text-yellow-200 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
      case ORDER_STATUS.CANCELLED:
        return 'text-red-700 dark:text-red-200 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
      default:
        return 'text-tertiary bg-gray-50 dark:bg-gray-800 border-primary'
    }
  }

  return (
    <div className="min-h-screen page-background py-8">
      <div className="container-custom">
        <PageHeader
          title="My Orders"
          backTo={ROUTES.SHOP}
          description={
            orders.length === 0
              ? 'You have no orders yet'
              : `${orders.length} ${orders.length === 1 ? 'order' : 'orders'} placed`}
        />

        {/* Orders List */}
        {orders.length === 0 ? (
          <Card>
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
                <Package className="h-10 w-10 text-tertiary" />
              </div>
              <h2 className="text-primary mb-2">No orders yet</h2>
              <p className="text-tertiary mb-8 max-w-md mx-auto">
                When you place orders, they will appear here
              </p>
              <Link to={ROUTES.SHOP}>
                <Button variant="primary" size="lg">
                  Start Shopping
                </Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {orders.map((order: Order) => (
              <Card key={order.id}>
                {/* Order Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 pb-4 border-b border-primary">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-primary">Order #{order.id}</h3>
                      <span
                        className={`px-2 py-1 text-xs font-medium border rounded-full capitalize flex items-center gap-1 ${getStatusColor(order.status)}`}
                      >
                        {getStatusIcon(order.status)}
                        <span>{order.status}</span>
                      </span>
                    </div>
                    <p className="text-sm text-tertiary">Placed on {formatDate(order.createdAt)}</p>
                  </div>
                  <Link to={buildRoute(ROUTES.ORDER_CONFIRMATION, { orderId: order.id })}>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                  </Link>
                </div>

                {/* Order Items Preview */}
                <div className="space-y-3 mb-4">
                  {order.items.slice(0, 3).map((item: OrderItem) => (
                    <div key={String(item.productId) + item.name} className="flex gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-md border border-primary"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-primary truncate">{item.name}</h4>
                        <p className="text-sm text-tertiary">Quantity: {item.quantity}</p>
                        <p className="text-sm font-medium text-secondary">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <p className="text-sm text-tertiary">
                      +{order.items.length - 3} more {order.items.length - 3 === 1 ? 'item' : 'items'}
                    </p>
                  )}
                </div>

                {/* Order Summary */}
                <div className="pt-4 border-t border-primary">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-tertiary">
                      <p>
                        {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                      </p>
                      <p className="mt-1">Shipping: {order.shippingMethod?.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-tertiary">Total</p>
                      <p className="text-xl font-bold text-primary">{formatCurrency(order.total)}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default OrdersPage
