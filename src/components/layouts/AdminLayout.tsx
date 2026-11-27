import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AdminSidebar from '@/features/admin/components/AdminSidebar'
import AdminHeader from '@/features/admin/components/AdminHeader'

const AdminLayout = () => {
  const { pathname } = useLocation()

  // Scroll main content to top when route changes
  useEffect(() => {
    const mainContent = document.querySelector('main')
    if (mainContent) {
      mainContent.scrollTop = 0
    }
  }, [pathname])

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <AdminHeader />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-900">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout