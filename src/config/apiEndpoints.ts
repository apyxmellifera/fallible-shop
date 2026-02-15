// src/config/apiEndpoints.ts

/**
 * Laravel API endpoints
 * Centralized API endpoint management
 */

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh',
    ME: '/auth/me',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
    RESEND_VERIFICATION: '/auth/resend-verification',
  },

  // Products
  PRODUCTS: {
    LIST: '/products',
    DETAILS: (id: string | number) => `/products/${id}`,
    CREATE: '/products',
    UPDATE: (id: string | number) => `/products/${id}`,
    DELETE: (id: string | number) => `/products/${id}`,
    FEATURED: '/products/featured',
    TRENDING: '/products/trending',
    RELATED: (id: string | number) => `/products/${id}/related`,
  },

  // Categories
  CATEGORIES: {
    LIST: '/categories',
    DETAILS: (id: string | number) => `/categories/${id}`,
    PRODUCTS: (id: string | number) => `/categories/${id}/products`,
  },

  // Cart
  CART: {
    GET: '/cart',
    ADD: '/cart/add',
    UPDATE: '/cart/update',
    REMOVE: '/cart/remove',
    CLEAR: '/cart/clear',
    APPLY_COUPON: '/cart/apply-coupon',
  },

  // Orders
  ORDERS: {
    LIST: '/orders',
    DETAILS: (id: string | number) => `/orders/${id}`,
    CREATE: '/orders',
    CANCEL: (id: string | number) => `/orders/${id}/cancel`,
    TRACK: (id: string | number) => `/orders/${id}/track`,
    INVOICE: (id: string | number) => `/orders/${id}/invoice`,
  },

  // User Account
  USER: {
    PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile',
    CHANGE_PASSWORD: '/user/change-password',
    ADDRESSES: '/user/addresses',
    ADD_ADDRESS: '/user/addresses',
    UPDATE_ADDRESS: (id: string | number) => `/user/addresses/${id}`,
    DELETE_ADDRESS: (id: string | number) => `/user/addresses/${id}`,
    WISHLIST: '/user/wishlist',
    ADD_TO_WISHLIST: '/user/wishlist/add',
    REMOVE_FROM_WISHLIST: (id: string | number) => `/user/wishlist/${id}`,
  },

  // Reviews
  REVIEWS: {
    LIST: (productId: string | number) => `/products/${productId}/reviews`,
    CREATE: (productId: string | number) => `/products/${productId}/reviews`,
    UPDATE: (id: string | number) => `/reviews/${id}`,
    DELETE: (id: string | number) => `/reviews/${id}`,
  },

  // Search
  SEARCH: {
    PRODUCTS: '/search/products',
    SUGGESTIONS: '/search/suggestions',
  },

  // Payment
  PAYMENT: {
    PROCESS: '/payment/process',
    VERIFY: '/payment/verify',
    METHODS: '/payment/methods',
  },

  // Admin
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    PRODUCTS: {
      LIST: '/admin/products',
      CREATE: '/admin/products',
      UPDATE: (id: string | number) => `/admin/products/${id}`,
      DELETE: (id: string | number) => `/admin/products/${id}`,
      BULK_DELETE: '/admin/products/bulk-delete',
    },
    ORDERS: {
      LIST: '/admin/orders',
      DETAILS: (id: string | number) => `/admin/orders/${id}`,
      UPDATE_STATUS: (id: string | number) => `/admin/orders/${id}/status`,
    },
    USERS: {
      LIST: '/admin/users',
      DETAILS: (id: string | number) => `/admin/users/${id}`,
      BAN: (id: string | number) => `/admin/users/${id}/ban`,
      UNBAN: (id: string | number) => `/admin/users/${id}/unban`,
    },
    CATEGORIES: {
      LIST: '/admin/categories',
      CREATE: '/admin/categories',
      UPDATE: (id: string | number) => `/admin/categories/${id}`,
      DELETE: (id: string | number) => `/admin/categories/${id}`,
    },
    COUPONS: {
      LIST: '/admin/coupons',
      CREATE: '/admin/coupons',
      UPDATE: (id: string | number) => `/admin/coupons/${id}`,
      DELETE: (id: string | number) => `/admin/coupons/${id}`,
    },
    REPORTS: {
      SALES: '/admin/reports/sales',
      PRODUCTS: '/admin/reports/products',
      USERS: '/admin/reports/users',
    },
  },
} as const;