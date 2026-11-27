// src/routes/constants.ts

import type { ID } from '@/types/common.types'

export const ROUTES = {
  // Public Routes
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',

  // Customer Routes
  SHOP: '/shop',
  SHOP_CATEGORY: '/shop/category/:categoryId',
  PRODUCT_DETAILS: '/products/:id',
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDER_CONFIRMATION: '/order-confirmation/:orderId',
  REVIEWS_TEST: '/reviews-test',
  PROFILE: '/profile',
  WISHLIST: '/wishlist',
  ORDERS: '/orders',

  // Admin Routes
  ADMIN: '/admin',
  ADMIN_LOGIN: '/admin/login',
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_ORDERS: '/admin/orders',
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_CUSTOMERS: '/admin/customers',
  ADMIN_ANALYTICS: '/admin/analytics',
  ADMIN_SETTINGS: '/admin/settings',

  // Test Routes
  UI_TEST: '/ui-test',
  PRODUCTS_TEST: '/products-test',
  REVIEW_TEST: '/review-test',
} as const

/**
 * Build a route path by replacing placeholders with actual values
 * @param route - The route template (e.g., '/products/:id')
 * @param params - Object with parameters to replace (e.g., { id: '123' })
 * @returns The built route path (e.g., '/products/123')
 * 
 * @example
 * buildRoute(ROUTES.PRODUCT_DETAILS, { id: 'iphone-15' })
 * // Returns: '/products/iphone-15'
 * 
 * buildRoute(ROUTES.ORDER_CONFIRMATION, { orderId: 'ORD-001' })
 * // Returns: '/order-confirmation/ORD-001'
 */
export function buildRoute(
  route: string,
  params?: Record<string, string | number>
): string {
  if (!params) return route

  let builtRoute = route
  
  // Replace all :paramName with actual values
  Object.entries(params).forEach(([key, value]) => {
    builtRoute = builtRoute.replace(`:${key}`, String(value))
  })

  return builtRoute
}

// ✅ Accept ID type (string | number)
export const buildCategoryRoute = (
  categoryId: ID,
  subcategoryId?: ID
): string => {
  const params = new URLSearchParams({
    category: String(categoryId),
    ...(subcategoryId && { subcategory: String(subcategoryId) }),
  })
  return `${ROUTES.SHOP_CATEGORY}?${params.toString()}`
}

