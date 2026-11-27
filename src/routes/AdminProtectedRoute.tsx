import { Navigate, useLocation } from 'react-router-dom'
import { useAdminAuth } from '@/features/admin/hooks/useAdminAuth'
import { Spinner } from '@/components/ui'
import { ROUTES } from './constants'

interface AdminProtectedRouteProps {
  children: React.ReactNode
}

const AdminProtectedRoute = ({ children }: AdminProtectedRouteProps) => {
  const { isAuthenticated, isLoading } = useAdminAuth()
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <Spinner size="lg" label="Loading..." />
      </div>
    )
  }

  // If not authenticated, redirect to admin login
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.ADMIN_LOGIN} state={{ from: location }} replace />
  }

  return <>{children}</>
}

export default AdminProtectedRoute