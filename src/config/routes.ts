// src/config/routes.ts

/**
 * Frontend route paths
 * Centralized route management for type-safe navigation
 */

export const ROUTES = {
  // Public Routes
  HOME: '/',
  SHOP: '/shop',
  PRODUCT_DETAILS: '/products/:id',
  SEARCH: '/search',
  ABOUT: '/about',
  CONTACT: '/contact',

  // Auth Routes
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  VERIFY_EMAIL: '/verify-email',

  // Cart & Checkout
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDER_SUCCESS: '/order/success',
  ORDER_FAILED: '/order/failed',

  // User Account (Protected)
  DASHBOARD: '/dashboard',
  PROFILE: '/dashboard/profile',
  ORDERS: '/dashboard/orders',
  ORDER_DETAILS: '/dashboard/orders/:id',
  WISHLIST: '/dashboard/wishlist',
  ADDRESSES: '/dashboard/addresses',
  SETTINGS: '/dashboard/settings',

  // Admin (Protected)
  ADMIN: '/admin',
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_PRODUCT_CREATE: '/admin/products/create',
  ADMIN_PRODUCT_EDIT: '/admin/products/:id/edit',
  ADMIN_ORDERS: '/admin/orders',
  ADMIN_ORDER_DETAILS: '/admin/orders/:id',
  ADMIN_USERS: '/admin/users',
  ADMIN_CATEGORIES: '/admin/categories',
  ADMIN_COUPONS: '/admin/coupons',
  ADMIN_REPORTS: '/admin/reports',

  // Error Pages
  NOT_FOUND: '/404',
  UNAUTHORIZED: '/401',
  SERVER_ERROR: '/500',
} as const;

/**
 * Helper function to build dynamic routes
 */
export const buildRoute = (route: string, params: Record<string, string | number>): string => {
  let path = route;
  Object.entries(params).forEach(([key, value]) => {
    path = path.replace(`:${key}`, String(value));
  });
  return path;
};

/**
 * Usage examples:
 * 
 * buildRoute(ROUTES.PRODUCT_DETAILS, { id: '123' })
 * // Returns: '/products/123'
 * 
 * buildRoute(ROUTES.ORDER_DETAILS, { id: '456' })
 * // Returns: '/dashboard/orders/456'
 */

/**
 * Check if route requires authentication
 */
export const isProtectedRoute = (path: string): boolean => {
  const protectedPrefixes = ['/dashboard', '/admin'];
  return protectedPrefixes.some((prefix) => path.startsWith(prefix));
};

/**
 * Check if route is admin-only
 */
export const isAdminRoute = (path: string): boolean => {
  return path.startsWith('/admin');
};