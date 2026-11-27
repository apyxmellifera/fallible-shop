import { Route } from 'react-router-dom'
import { ROUTES } from './constants'
import LoginPage from '@/pages/LoginPage'
import SignupPage from '@/pages/SignupPage'
import ForgotPasswordPage from '@/pages/ForgotPasswordPage'
import ResetPasswordPage from '@/pages/ResetPasswordPage'
import ProtectedRoute from './ProtectedRoute'

export const AuthRoutes = (
  <>
    <Route
      path={ROUTES.LOGIN}
      element={
        <ProtectedRoute requireAuth={false}>
          <LoginPage />
        </ProtectedRoute>
      }
    />
    <Route
      path={ROUTES.SIGNUP}
      element={
        <ProtectedRoute requireAuth={false}>
          <SignupPage />
        </ProtectedRoute>
      }
    />
    <Route
      path={ROUTES.FORGOT_PASSWORD}
      element={
        <ProtectedRoute requireAuth={false}>
          <ForgotPasswordPage />
        </ProtectedRoute>
      }
    />
    <Route
      path={ROUTES.RESET_PASSWORD}
      element={
        <ProtectedRoute requireAuth={false}>
          <ResetPasswordPage />
        </ProtectedRoute>
      }
    />
  </>
)