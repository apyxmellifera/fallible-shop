import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  LogOut,
  ChevronRight,
} from 'lucide-react'
import { useAdminAuth } from '@/features/admin/hooks/useAdminAuth'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/routes/constants'

const AdminSidebar = () => {
  const { logoutAdmin } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: 'Dashboard',
      href: ROUTES.ADMIN_DASHBOARD,
    },
    {
      icon: ShoppingCart,
      label: 'Orders',
      href: ROUTES.ADMIN_ORDERS,
    },
    {
      icon: Package,
      label: 'Products',
      href: ROUTES.ADMIN_PRODUCTS,
    },
    {
      icon: Users,
      label: 'Customers',
      href: ROUTES.ADMIN_CUSTOMERS,
    },
    {
      icon: BarChart3,
      label: 'Analytics',
      href: ROUTES.ADMIN_ANALYTICS,
    },
    {
      icon: Settings,
      label: 'Settings',
      href: ROUTES.ADMIN_SETTINGS,
    },
  ]

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logoutAdmin()
      navigate(ROUTES.ADMIN_LOGIN)
    }
  }

  return (
    <aside className="w-64 bg-gray-950 border-r border-gray-800 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-lg font-bold">⚙️</span>
          </div>
          <h1 className="text-xl font-bold">Fallible Admin</h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.href

          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
              {isActive && <ChevronRight className="h-4 w-4 ml-auto" />}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default AdminSidebar