// src/routes/CustomerRoutes.tsx

import { Route } from 'react-router-dom'
import { ROUTES } from './constants'

// Pages
import ShopPage from '@/pages/ShopPage'
import ProductDetailsPage from '@/pages/ProductDetailsPage'
import CartPage from '@/pages/CartPage'
import CategorySubcategoryPage from '@/pages/CategorySubcategoryPage'
import CheckoutPage from '@/pages/CheckoutPage'
import OrderConfirmationPage from '@/pages/OrderConfirmationPage'
import ProfilePage from '@/pages/ProfilePage'
import WishlistPage from '@/pages/WishlistPage'
import OrdersPage from '@/pages/OrdersPage'
import NotFoundPage from '@/pages/NotFoundPage'

// Layouts & Guards
import MainLayout from '@/components/layouts/MainLayout'
import ProtectedRoute from './ProtectedRoute'

export const CustomerRoutes = (
  <>
    <Route element={<MainLayout />}>
      {/* Public customer routes */}
      <Route path={ROUTES.SHOP} element={<ShopPage />} />
      <Route path={ROUTES.SHOP_CATEGORY} element={<CategorySubcategoryPage />} />
      <Route path={ROUTES.PRODUCT_DETAILS} element={<ProductDetailsPage />} />
      <Route path={ROUTES.CART} element={<CartPage />} />

      {/* Protected customer routes - uses Outlet */}
      <Route element={<ProtectedRoute requireAuth={true} />}>
        <Route path={ROUTES.CHECKOUT} element={<CheckoutPage />} />
        <Route path={ROUTES.ORDER_CONFIRMATION} element={<OrderConfirmationPage />} />
        <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
        <Route path={ROUTES.WISHLIST} element={<WishlistPage />} />
        <Route path={ROUTES.ORDERS} element={<OrdersPage />} />
      </Route>

      {/* Test Routes */} 

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </>
)