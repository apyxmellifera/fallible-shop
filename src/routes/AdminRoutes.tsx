import { Route } from 'react-router-dom'
import { ROUTES } from './constants'

// Pages
import AdminLogin from '@/pages/admin/AdminLogin'
import AdminDashboard from '@/pages/admin/AdminDashboard'
import AdminOrdersPage from '@/pages/admin/AdminOrdersPage'
import AdminProductsPage from '@/pages/admin/AdminProductsPage'
import AdminCustomersPage from '@/pages/admin/AdminCustomersPage'
import AdminAnalyticsPage from '@/pages/admin/AdminAnalyticsPage'
import AdminSettingsPage from '@/pages/admin/AdminSettingsPage'

// Layout & Guards
import AdminLayout from '@/components/layouts/AdminLayout'
import AdminProtectedRoute from './AdminProtectedRoute'

export const AdminRoutes = (
  <>
    <Route path={ROUTES.ADMIN_LOGIN} element={<AdminLogin />} />

    <Route
      path={ROUTES.ADMIN}
      element={
        <AdminProtectedRoute>
          <AdminLayout />
        </AdminProtectedRoute>
      }
    >
      <Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminDashboard />} />
      <Route path={ROUTES.ADMIN_ORDERS} element={<AdminOrdersPage />} />
      <Route path={ROUTES.ADMIN_PRODUCTS} element={<AdminProductsPage />} />
      <Route path={ROUTES.ADMIN_CUSTOMERS} element={<AdminCustomersPage />} />
      <Route path={ROUTES.ADMIN_ANALYTICS} element={<AdminAnalyticsPage />} />
      <Route path={ROUTES.ADMIN_SETTINGS} element={<AdminSettingsPage />} />
    </Route>
  </>
)