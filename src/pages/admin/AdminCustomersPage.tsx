import { useState } from 'react'
import { MessageSquare, Trash2, Edit2, ShoppingCart } from 'lucide-react'
import { Card, Button } from '@/components/ui'
import AdminTable from '@/features/admin/components/tables/AdminTable'
import AdminFilters, { type FilterConfig } from '@/features/admin/components/filters/AdminFilters'
import AdminModal from '@/features/admin/components/modals/AdminModal'
import CustomerForm from '@/features/admin/components/forms/CustomerForm'
import type { CustomerFormData } from '@/features/admin/components/forms/CustomerForm'
import type { AdminTableColumn } from '@/features/admin/components/tables/AdminTable'
import toast from 'react-hot-toast'

interface Customer {
  id: number
  firstName: string
  lastName: string
  fullName: string
  email: string
  phone: string
  totalOrders: number
  totalSpent: number
  status: 'active' | 'inactive'
  joinDate: string
  lastOrder: string
}

const AdminCustomersPage = () => {
  // Mock data
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      fullName: 'John Doe',
      email: 'john@example.com',
      phone: '+1 (555) 123-4567',
      totalOrders: 5,
      totalSpent: 3455,
      status: 'active',
      joinDate: '2023-01-15',
      lastOrder: '2 days ago',
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      fullName: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+1 (555) 234-5678',
      totalOrders: 12,
      totalSpent: 8932,
      status: 'active',
      joinDate: '2022-06-20',
      lastOrder: '1 week ago',
    },
    {
      id: 3,
      firstName: 'Mike',
      lastName: 'Johnson',
      fullName: 'Mike Johnson',
      email: 'mike@example.com',
      phone: '+1 (555) 345-6789',
      totalOrders: 3,
      totalSpent: 1299,
      status: 'active',
      joinDate: '2024-01-10',
      lastOrder: '3 weeks ago',
    },
    {
      id: 4,
      firstName: 'Sarah',
      lastName: 'Williams',
      fullName: 'Sarah Williams',
      email: 'sarah@example.com',
      phone: '+1 (555) 456-7890',
      totalOrders: 0,
      totalSpent: 0,
      status: 'inactive',
      joinDate: '2023-03-25',
      lastOrder: 'Never',
    },
  ])

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<'view' | 'edit'>('view')
  const [isLoading, setIsLoading] = useState(false)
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
        { label: 'Active', value: 'active' },
        { label: 'Inactive', value: 'inactive' },
      ],
    },
    {
      id: 'search',
      label: 'Search',
      type: 'search',
      placeholder: 'Name or email...',
    },
  ]

  // Filter customers
  const filteredCustomers = customers.filter((customer) => {
    if (filters.status && customer.status !== filters.status) return false
    if (
      filters.search &&
      !customer.fullName.toLowerCase().includes(filters.search.toLowerCase()) &&
      !customer.email.toLowerCase().includes(filters.search.toLowerCase())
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

  const handleViewCustomer = (customer: Customer) => {
    setSelectedCustomer(customer)
    setModalMode('view')
    setIsModalOpen(true)
  }

  const handleEditCustomer = (customer: Customer) => {
    setSelectedCustomer(customer)
    setModalMode('edit')
    setIsModalOpen(true)
  }

  const handleDeleteCustomer = (customerId: number) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      setCustomers((prev) => prev.filter((c) => c.id !== customerId))
      toast.success('Customer deleted successfully')
    }
  }

  const handleSubmitCustomer = async (data: CustomerFormData) => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (selectedCustomer) {
        setCustomers((prev) =>
          prev.map((c) =>
            c.id === selectedCustomer.id
              ? {
                  ...c,
                  ...data,
                  fullName: `${data.firstName} ${data.lastName}`,
                }
              : c
          )
        )
        toast.success('Customer updated successfully')
      }

      setIsModalOpen(false)
      setSelectedCustomer(null)
    } finally {
      setIsLoading(false)
    }
  }

  const activeFiltersCount = Object.values(filters).filter((v) => v).length

  // Stats
  const totalCustomers = customers.length
  const activeCustomers = customers.filter((c) => c.status === 'active').length
  const totalSpent = customers.reduce((sum, c) => sum + c.totalSpent, 0)
  const averageSpent = customers.length > 0 ? Math.round(totalSpent / customers.length) : 0

  // Table columns
  const columns: AdminTableColumn<Customer>[] = [
    {
      key: 'fullName',
      label: 'Customer',
    },
    {
      key: 'email',
      label: 'Email',
    },
    {
      key: 'totalOrders',
      label: 'Orders',
      width: '80px',
      align: 'center',
    },
    {
      key: 'totalSpent',
      label: 'Total Spent',
      width: '120px',
      align: 'right',
      render: (customer) => `$${customer.totalSpent.toLocaleString()}`,
    },
    {
      key: 'status',
      label: 'Status',
      width: '100px',
      align: 'center',
      render: (customer) => (
        <span
          className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
            customer.status === 'active'
              ? 'bg-green-500 bg-opacity-20 text-green-400'
              : 'bg-gray-500 bg-opacity-20 text-gray-400'
          }`}
        >
          {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
        </span>
      ),
    },
    {
      key: 'joinDate',
      label: 'Join Date',
      width: '120px',
      render: (customer) => new Date(customer.joinDate).toLocaleDateString(),
    },
  ]

  return (
    <div className="p-8 space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-white mb-2">Customers</h1>
        <p className="text-gray-400">Manage your customer base and track their activity</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <div className="p-6">
            <p className="text-xs text-gray-400 mb-2">Total Customers</p>
            <p className="text-2xl font-bold text-white">{totalCustomers}</p>
            <p className="text-xs text-gray-500 mt-2">{activeCustomers} active</p>
          </div>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <div className="p-6">
            <p className="text-xs text-gray-400 mb-2">Total Revenue</p>
            <p className="text-2xl font-bold text-white">${totalSpent.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-2">All time</p>
          </div>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <div className="p-6">
            <p className="text-xs text-gray-400 mb-2">Average Spend</p>
            <p className="text-2xl font-bold text-white">${averageSpent.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-2">Per customer</p>
          </div>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <div className="p-6">
            <p className="text-xs text-gray-400 mb-2">Total Orders</p>
            <p className="text-2xl font-bold text-white">
              {customers.reduce((sum, c) => sum + c.totalOrders, 0)}
            </p>
            <p className="text-xs text-gray-500 mt-2">All customers</p>
          </div>
        </Card>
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
                  <h2 className="text-white">Customers List</h2>
                  <p className="text-sm text-gray-400 mt-1">Showing {filteredCustomers.length} customers</p>
                </div>
                <Button variant="outline" size="sm">
                  Export
                </Button>
              </div>
            </div>

            {/* Table */}
            <AdminTable
              columns={columns}
              data={filteredCustomers}
              emptyMessage="No customers found matching your filters"
              onRowClick={handleViewCustomer}
              actions={(customer) => (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleEditCustomer(customer)
                    }}
                    className="p-2 text-gray-400 hover:text-blue-400 transition-colors"
                    title="Edit customer"
                    aria-label={`Edit ${customer.firstName} ${customer.lastName}`}
                  >
                    <Edit2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDeleteCustomer(customer.id)
                    }}
                    className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                    title="Delete customer"
                    aria-label={`Delete ${customer.firstName} ${customer.lastName}`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            />
          </Card>
        </div>
      </div>

      {/* Customer Modal */}
      <AdminModal
        isOpen={isModalOpen}
        title={selectedCustomer ? `${selectedCustomer.fullName}` : 'Customer Details'}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedCustomer(null)
        }}
        size="lg"
        footer={
          modalMode !== 'edit' ? (
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsModalOpen(false)}
              >
                Close
              </Button>
              {selectedCustomer && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleEditCustomer(selectedCustomer)}
                >
                  Edit Customer
                </Button>
              )}
            </div>
          ) : (
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          )
        }
      >
        {modalMode === 'view' ? (
          // View Mode
          selectedCustomer && (
            <div className="space-y-6">
              {/* Customer Info */}
              <div>
                <h3 className="text-sm font-bold text-white mb-4">Customer Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Full Name</p>
                    <p className="text-sm font-medium text-white">{selectedCustomer.fullName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Status</p>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded ${
                        selectedCustomer.status === 'active'
                          ? 'bg-green-500 bg-opacity-20 text-green-400'
                          : 'bg-gray-500 bg-opacity-20 text-gray-400'
                      }`}
                    >
                      {selectedCustomer.status.charAt(0).toUpperCase() + selectedCustomer.status.slice(1)}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Email</p>
                    <p className="text-sm text-gray-300">{selectedCustomer.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Phone</p>
                    <p className="text-sm text-gray-300">{selectedCustomer.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Member Since</p>
                    <p className="text-sm text-gray-300">
                      {new Date(selectedCustomer.joinDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Last Order</p>
                    <p className="text-sm text-gray-300">{selectedCustomer.lastOrder}</p>
                  </div>
                </div>
              </div>

              {/* Order Stats */}
              <div className="border-t border-gray-700 pt-6">
                <h3 className="text-sm font-bold text-white mb-4">Order History</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-900 rounded-lg">
                    <div className="flex items-center gap-3">
                      <ShoppingCart className="h-5 w-5 text-blue-400" />
                      <div>
                        <p className="text-xs text-gray-400">Total Orders</p>
                        <p className="text-2xl font-bold text-white">{selectedCustomer.totalOrders}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-900 rounded-lg">
                    <div className="flex items-center gap-3">
                      <ShoppingCart className="h-5 w-5 text-green-400" />
                      <div>
                        <p className="text-xs text-gray-400">Total Spent</p>
                        <p className="text-2xl font-bold text-white">
                          ${selectedCustomer.totalSpent.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="border-t border-gray-700 pt-6 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 justify-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Send Message
                </Button>
                <Button variant="outline" size="sm" className="flex-1 justify-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  View Orders
                </Button>
              </div>
            </div>
          )
        ) : (
          // Edit Mode
          selectedCustomer && (
            <CustomerForm
              initialData={{
                firstName: selectedCustomer.firstName,
                lastName: selectedCustomer.lastName,
                email: selectedCustomer.email,
                phone: selectedCustomer.phone,
                status: selectedCustomer.status,
              }}
              isLoading={isLoading}
              onSubmit={handleSubmitCustomer}
              onCancel={() => setIsModalOpen(false)}
            />
          )
        )}
      </AdminModal>
    </div>
  )
}

export default AdminCustomersPage
