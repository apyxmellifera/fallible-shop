// src/routes/ProtectedRoute.tsx

import { Navigate, useLocation, Outlet } from 'react-router-dom'
import { useAuth } from '@/features/auth'
import { Spinner } from '@/components/ui'
import { ROUTES } from './constants'

interface ProtectedRouteProps {
  children?: React.ReactNode  
  requireAuth?: boolean
  redirectTo?: string
}

const ProtectedRoute = ({ 
  children, 
  requireAuth = true,
  redirectTo = ROUTES.LOGIN 
}: ProtectedRouteProps) => {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Spinner size="lg" label="Loading..." />
      </div>
    )
  }

  // If route requires auth and user is not authenticated
  if (requireAuth && !isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />
  }

  // If user is authenticated but shouldn't access this route (e.g., login page)
  if (!requireAuth && isAuthenticated) {
    return <Navigate to={ROUTES.SHOP} replace />
  }

  // If no children, render Outlet (for layout mode)
  // Otherwise render children (for direct wrapping mode)
  return children ? <>{children}</> : <Outlet />
}

export default ProtectedRoute