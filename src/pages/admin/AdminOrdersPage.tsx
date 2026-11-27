import { useState } from 'react'
import { Trash2, ArrowRight } from 'lucide-react'
import { Card, Button } from '@/components/ui'
import AdminTable from '@/features/admin/components/tables/AdminTable'
import AdminFilters, { type FilterConfig } from '@/features/admin/components/filters/AdminFilters'
import AdminModal from '@/features/admin/components/modals/AdminModal'
import ConfirmationModal from '@/features/admin/components/modals/ConfirmationModal'
import type { AdminTableColumn } from '@/features/admin/components/tables/AdminTable'
import toast from 'react-hot-toast'

interface OrderItem {
  name: string
  quantity: number
  price: number
}

interface Order {
  id: string
  customer: string
  email: string
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  date: string
  items: OrderItem[]
  shippingAddress: string
}

const AdminOrdersPage = () => {
  // Mock data
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '#ORD-001',
      customer: 'John Doe',
      email: 'john@example.com',
      total: 1299,
      status: 'delivered',
      date: '2024-06-05',
      items: [
        { name: 'iPhone 15 Pro Max', quantity: 1, price: 1199 },
        { name: 'AppleCare+', quantity: 1, price: 100 },
      ],
      shippingAddress: '123 Main St, New York, NY 10001',
    },
    {
      id: '#ORD-002',
      customer: 'Jane Smith',
      email: 'jane@example.com',
      total: 2498,
      status: 'shipped',
      date: '2024-06-04',
      items: [
        { name: 'MacBook Pro M3', quantity: 1, price: 1999 },
        { name: 'Magic Keyboard', quantity: 1, price: 299 },
        { name: 'USB-C Cable', quantity: 2, price: 100 },
      ],
      shippingAddress: '456 Oak Ave, Los Angeles, CA 90001',
    },
    {
      id: '#ORD-003',
      customer: 'Mike Johnson',
      email: 'mike@example.com',
      total: 899,
      status: 'processing',
      date: '2024-06-03',
      items: [{ name: 'iPad Pro M2', quantity: 1, price: 899 }],
      shippingAddress: '789 Pine Rd, Chicago, IL 60601',
    },
    {
      id: '#ORD-004',
      customer: 'Sarah Williams',
      email: 'sarah@example.com',
      total: 649,
      status: 'pending',
      date: '2024-06-02',
      items: [
        { name: 'AirPods Pro 2', quantity: 1, price: 249 },
        { name: 'Apple Watch Series 9', quantity: 1, price: 400 },
      ],
      shippingAddress: '321 Elm St, Houston, TX 77001',
    },
  ])

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [filters, setFilters] = useState({
    status: '',
    search: '',
  })

  // Filter config
  const filterConfig: FilterConfig[] = [
    {
      id: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Processing', value: 'processing' },
        { label: 'Shipped', value: 'shipped' },
        { label: 'Delivered', value: 'delivered' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
    },
    {
      id: 'search',
      label: 'Search',
      type: 'search',
      placeholder: 'Order ID or customer...',
    },
  ]

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    if (filters.status && order.status !== filters.status) return false
    if (
      filters.search &&
      !order.id.toLowerCase().includes(filters.search.toLowerCase()) &&
      !order.customer.toLowerCase().includes(filters.search.toLowerCase())
    )
      return false
    return true
  })

  const handleFilterChange = (filterId: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterId]: value,
    }))
  }

  const handleClearFilters = () => {
    setFilters({
      status: '',
      search: '',
    })
  }

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order)
    setIsModalOpen(true)
  }

  const handleDeleteClick = (orderId: string) => {
    setOrderToDelete(orderId)
    setIsConfirmOpen(true)
  }

  const handleConfirmDelete = async () => {
    if (!orderToDelete) return

    setIsDeleting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      setOrders((prev) => prev.filter((o) => o.id !== orderToDelete))
      toast.success('Order cancelled successfully')
      setIsConfirmOpen(false)
      setOrderToDelete(null)
    } finally {
      setIsDeleting(false)
    }
  }

  const activeFiltersCount = Object.values(filters).filter((v) => v).length

  // Table columns
  const columns: AdminTableColumn<Order>[] = [
    {
      key: 'id',
      label: 'Order ID',
      width: '120px',
    },
    {
      key: 'customer',
      label: 'Customer',
    },
    {
      key: 'email',
      label: 'Email',
    },
    {
      key: 'total',
      label: 'Total',
      width: '100px',
      align: 'right',
      render: (order) => `$${order.total.toLocaleString()}`,
    },
    {
      key: 'status',
      label: 'Status',
      width: '120px',
      align: 'center',
      render: (order) => (
        <span
          className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
            order.status === 'delivered'
              ? 'bg-green-500 bg-opacity-20 text-green-400'
              : order.status === 'shipped'
                ? 'bg-blue-500 bg-opacity-20 text-blue-400'
                : order.status === 'processing'
                  ? 'bg-yellow-500 bg-opacity-20 text-yellow-400'
                  : order.status === 'pending'
                    ? 'bg-gray-500 bg-opacity-20 text-gray-400'
                    : 'bg-red-500 bg-opacity-20 text-red-400'
          }`}
        >
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </span>
      ),
    },
    {
      key: 'date',
      label: 'Date',
      width: '120px',
      render: (order) => new Date(order.date).toLocaleDateString(),
    },
  ]

  return (
    <div className="p-8 space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-white mb-2">Orders</h1>
        <p className="text-gray-400">Manage and track customer orders</p>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Filters */}
        <div>
          <AdminFilters
            filters={filterConfig}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            activeFiltersCount={activeFiltersCount}
          />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Card className="bg-gray-800 border-gray-700">
            {/* Header */}
            <div className="p-6 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-white">Orders List</h2>
                  <p className="text-sm text-gray-400 mt-1">Showing {filteredOrders.length} orders</p>
                </div>
                <Button variant="outline" size="sm">
                  Export
                </Button>
              </div>
            </div>

            {/* Table */}
            <AdminTable
              columns={columns}
              data={filteredOrders}
              emptyMessage="No orders found matching your filters"
              onRowClick={handleViewOrder}
              actions={(order) => (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleViewOrder(order)
                    }}
                    className="p-2 text-gray-400 hover:text-blue-400 transition-colors"
                    title="View order"
                    aria-label={`View order ${order.id}`}
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDeleteClick(order.id)
                    }}
                    className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                    title="Cancel order"
                    aria-label={`Cancel order ${order.id}`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            />
          </Card>
        </div>
      </div>

      {/* Order Details Modal */}
      <AdminModal
        isOpen={isModalOpen}
        title={selectedOrder ? `Order ${selectedOrder.id}` : 'Order Details'}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedOrder(null)
        }}
        size="lg"
        footer={
          <Button variant="outline" onClick={() => setIsModalOpen(false)}>
            Close
          </Button>
        }
      >
        {selectedOrder && (
          <div className="space-y-6">
            {/* Customer Info */}
            <div>
              <h3 className="text-sm font-bold text-white mb-3">Customer Information</h3>
              <div className="space-y-2">
                <p className="text-sm">
                  <span className="text-gray-400">Name:</span>
                  <span className="text-white ml-2">{selectedOrder.customer}</span>
                </p>
                <p className="text-sm">
                  <span className="text-gray-400">Email:</span>
                  <span className="text-white ml-2">{selectedOrder.email}</span>
                </p>
                <p className="text-sm">
                  <span className="text-gray-400">Date:</span>
                  <span className="text-white ml-2">{new Date(selectedOrder.date).toLocaleDateString()}</span>
                </p>
              </div>
            </div>

            {/* Order Items */}
            <div className="border-t border-gray-700 pt-6">
              <h3 className="text-sm font-bold text-white mb-3">Order Items</h3>
              <div className="space-y-2">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-2 bg-gray-900 rounded">
                    <div>
                      <p className="text-sm text-white">{item.name}</p>
                      <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm text-white font-medium">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="border-t border-gray-700 pt-6">
              <h3 className="text-sm font-bold text-white mb-3">Shipping Address</h3>
              <p className="text-sm text-gray-300">{selectedOrder.shippingAddress}</p>
            </div>

            {/* Status & Total */}
            <div className="border-t border-gray-700 pt-6 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">Status</p>
                <span
                  className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                    selectedOrder.status === 'delivered'
                      ? 'bg-green-500 bg-opacity-20 text-green-400'
                      : selectedOrder.status === 'shipped'
                        ? 'bg-blue-500 bg-opacity-20 text-blue-400'
                        : selectedOrder.status === 'processing'
                          ? 'bg-yellow-500 bg-opacity-20 text-yellow-400'
                          : 'bg-gray-500 bg-opacity-20 text-gray-400'
                  }`}
                >
                  {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                </span>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Total Amount</p>
                <p className="text-lg font-bold text-white">${selectedOrder.total.toLocaleString()}</p>
              </div>
            </div>
          </div>
        )}
      </AdminModal>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={isConfirmOpen}
        title="Cancel Order?"
        message={`Are you sure you want to cancel order ${orderToDelete}? This action cannot be undone.`}
        confirmText="Cancel Order"
        cancelText="Keep Order"
        isDangerous={true}
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setIsConfirmOpen(false)
          setOrderToDelete(null)
        }}
      />
    </div>
  )
}

export default AdminOrdersPage
