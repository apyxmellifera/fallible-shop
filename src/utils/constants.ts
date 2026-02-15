// src/utils/constants.ts

/**
 * Application-wide constants
 * Keep this file organized by category
 */

// App Info
export const APP_NAME = 'Fallible Shop';
export const APP_DESCRIPTION = 'E-commerce platform for learning testing and security';

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const PRODUCTS_PER_PAGE = 12;
export const ORDERS_PER_PAGE = 10;

// Cart
export const MAX_CART_QUANTITY = 99;
export const MIN_CART_QUANTITY = 1;

// Currency
export const CURRENCY_CODE = 'USD';
export const CURRENCY_SYMBOL = '$';

// Authentication
export const TOKEN_KEY = 'auth_token';
export const USER_KEY = 'user_data';
export const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes in milliseconds

// Form Validation
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 128;
export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 50;

// API
export const API_TIMEOUT = 30000; // 30 seconds
export const REQUEST_RETRY_COUNT = 3;
export const REQUEST_RETRY_DELAY = 1000; // 1 second

// File Upload
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// Toast Duration
export const TOAST_DURATION = 3000; // 3 seconds
export const ERROR_TOAST_DURATION = 5000; // 5 seconds

// Debounce
export const SEARCH_DEBOUNCE_MS = 300;
export const INPUT_DEBOUNCE_MS = 500;

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER: 'user_data',
  CART: 'cart_items',
  WISHLIST: 'wishlist_items',
  RECENT_SEARCHES: 'recent_searches',
  THEME: 'app_theme',
} as const;

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
} as const;

// Payment Methods
export const PAYMENT_METHODS = {
  CREDIT_CARD: 'credit_card',
  PAYPAL: 'paypal',
  STRIPE: 'stripe',
  BANK_TRANSFER: 'bank_transfer',
  CASH_ON_DELIVERY: 'cod',
} as const;

// User Roles
export const USER_ROLES = {
  ADMIN: 'admin',
  CUSTOMER: 'customer',
  GUEST: 'guest',
} as const;