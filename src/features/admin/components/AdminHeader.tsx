import { useState } from 'react'
import { Search, User } from 'lucide-react'
import { useAdminAuth } from '@/features/admin/hooks/useAdminAuth'
import { NotificationBell, NotificationCenter } from '@/features/admin/components/notifications'
import { useNavigate } from 'react-router-dom'

interface SearchableAdminItem {
  id: number
  type: 'order' | 'product' | 'customer' | 'page'
  label: string
  url: string
}

const AdminHeader = () => {
  const navigate = useNavigate()
  const { adminUser } = useAdminAuth()
  const [isNotificationCenterOpen, setIsNotificationCenterOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<SearchableAdminItem[]>([])
  const [showResults, setShowResults] = useState(false)

  // Mock searchable data
  const searchableItems: SearchableAdminItem[] = [
    // Orders
    { id: 1, type: 'order', label: 'Order #ORD-001', url: '/admin/orders' },
    { id: 2, type: 'order', label: 'Order #ORD-002', url: '/admin/orders' },
    // Products
    { id: 3, type: 'product', label: 'iPhone 15 Pro Max', url: '/admin/products' },
    { id: 4, type: 'product', label: 'MacBook Pro M3', url: '/admin/products' },
    { id: 5, type: 'product', label: 'Samsung Galaxy S24', url: '/admin/products' },
    // Customers
    { id: 6, type: 'customer', label: 'John Doe', url: '/admin/customers' },
    { id: 7, type: 'customer', label: 'Jane Smith', url: '/admin/customers' },
    // Pages
    { id: 8, type: 'page', label: 'Dashboard', url: '/admin/dashboard' },
    { id: 9, type: 'page', label: 'Analytics', url: '/admin/analytics' },
    { id: 10, type: 'page', label: 'Settings', url: '/admin/settings' },
  ]

  const handleSearch = (query: string) => {
    setSearchQuery(query)

    if (query.trim() === '') {
      setSearchResults([])
      setShowResults(false)
      return
    }

    const results = searchableItems.filter((item) =>
      item.label.toLowerCase().includes(query.toLowerCase())
    )

    setSearchResults(results)
    setShowResults(true)
  }

  const handleSelectResult = (item: SearchableAdminItem) => {
    setSearchQuery('')
    setShowResults(false)
    navigate(item.url)
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'order':
        return 'text-blue-400'
      case 'product':
        return 'text-green-400'
      case 'customer':
        return 'text-purple-400'
      case 'page':
        return 'text-gray-400'
      default:
        return 'text-gray-400'
    }
  }

  return (
    <>
      <header className="bg-gray-950 border-b border-gray-800 px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Search */}
          <div className="flex-1 max-w-md relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="search"
                placeholder="Search orders, products, customers..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                onFocus={() => searchQuery && setShowResults(true)}
                className="w-full pl-10 pr-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none placeholder-gray-500"
              />

              {/* Search Results Dropdown */}
              {showResults && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
                  {searchResults.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelectResult(item)}
                      className="w-full px-4 py-3 hover:bg-gray-700 transition-colors text-left border-b border-gray-700 last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-semibold uppercase ${getTypeColor(item.type)}`}>
                          {item.type}
                        </span>
                        <span className="text-sm text-white">{item.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* No Results */}
              {showResults && searchResults.length === 0 && searchQuery && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-50 p-4">
                  <p className="text-sm text-gray-400">No results found for "{searchQuery}"</p>
                </div>
              )}
            </div>

            {/* Click outside to close */}
            {showResults && (
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowResults(false)}
              />
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6 ml-8">
            {/* Notification Bell */}
            <NotificationBell onClick={() => setIsNotificationCenterOpen(true)} />

            {/* User Profile */}
            <div className="flex items-center gap-3 pl-6 border-l border-gray-800">
              <div className="text-right">
                <p className="text-sm font-medium text-white">{adminUser?.fullName}</p>
                <p className="text-xs text-gray-400 capitalize">{adminUser?.role.replace('_', ' ')}</p>
              </div>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <User className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Notification Center */}
      <NotificationCenter
        isOpen={isNotificationCenterOpen}
        onClose={() => setIsNotificationCenterOpen(false)}
      />
    </>
  )
}

export default AdminHeader
