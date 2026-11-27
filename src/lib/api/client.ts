// src/lib/api/client.ts

import axios from 'axios';
import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { env } from '@/config/env';
import { STORAGE_KEYS } from '@/utils/constants';

/**
 * Axios instance configured for Laravel API
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeout,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // Important for Laravel Sanctum
});

/**
 * Request Interceptor
 * Attaches auth token to every request
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Get token from localStorage
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);

    // Attach token if exists
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log request in development
    if (env.isDevelopment && env.enableDebugMode) {
      console.log('🚀 API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        data: config.data,
      });
    }

    return config;
  },
  (error: AxiosError) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * Handles Laravel API responses and errors
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log response in development
    if (env.isDevelopment && env.enableDebugMode) {
      console.log('✅ API Response:', {
        url: response.config.url,
        status: response.status,
        data: response.data,
      });
    }

    return response;
  },
  async (error: AxiosError) => {
    // Log error in development
    if (env.isDevelopment) {
      console.error('❌ API Error:', {
        url: error.config?.url,
        status: error.response?.status,
        message: error.message,
        data: error.response?.data,
      });
    }

    // Handle specific error cases
    if (error.response) {
      const status = error.response.status;

      switch (status) {
        case 401:
          // Unauthorized - clear auth and redirect to login
          localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.USER);
          
          // Only redirect if not already on login page
          if (window.location.pathname !== '/login') {
            window.location.href = '/login';
          }
          break;

        case 403:
          // Forbidden - user doesn't have permission
          console.error('❌ Access forbidden');
          break;

        case 404:
          // Not found
          console.error('❌ Resource not found');
          break;

        case 422:
          // Laravel validation error
          console.error('❌ Validation error:', error.response.data);
          break;

        case 429:
          // Too many requests
          console.error('❌ Rate limit exceeded');
          break;

        case 500:
          // Server error
          console.error('❌ Server error');
          break;

        default:
          console.error(`❌ Error ${status}:`, error.message);
      }
    } else if (error.request) {
      // Request made but no response (network error)
      console.error('❌ Network error - no response received');
    } else {
      // Something else happened
      console.error('❌ Error:', error.message);
    }

    return Promise.reject(error);
  }
);

export default apiClient;

/**
 * Helper type for Laravel API responses
 */
export interface LaravelApiResponse<T = unknown> {
  data: T;
  message?: string;
  success?: boolean;
}

/**
 * Helper type for Laravel validation errors
 */
export interface LaravelValidationError {
  message: string;
  errors: Record<string, string[]>;
}

/**
 * Helper type for Laravel error response
 */
export interface LaravelErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
}
