// src/config/env.ts

/**
 * Environment variables configuration
 * Provides type-safe access to env vars with validation
 */

interface EnvConfig {
  // API
  apiBaseUrl: string;
  apiTimeout: number;

  // App
  appName: string;
  appEnv: 'development' | 'staging' | 'production';
  isDevelopment: boolean;
  isProduction: boolean;

  // Features
  enableMockApi: boolean;
  enableErrorSimulation: boolean;
  enableDebugMode: boolean;
}

/**
 * Get environment variable with fallback
 */
const getEnvVar = (key: string, fallback: string = ''): string => {
  return import.meta.env[key] ?? fallback; // I changed this from || to ??
};

/**
 * Parse boolean environment variable
 */
const parseBool = (value: string): boolean => {
  return value === 'true' || value === '1';
};

const parseAppEnv = (value: string): EnvConfig['appEnv'] =>
  value === 'staging' || value === 'production' ? value : 'development'

/**
 * Centralized environment configuration
 */
export const env: EnvConfig = {
  // API Configuration
  apiBaseUrl: getEnvVar('VITE_API_BASE_URL', 'http://localhost:8000/api'),
  apiTimeout: Number(getEnvVar('VITE_API_TIMEOUT', '30000')), // I changed form ParseInt to Number

  // App Configuration
  appName: getEnvVar('VITE_APP_NAME', 'Fallible Shop'),
  appEnv: parseAppEnv(getEnvVar('VITE_APP_ENV', 'development')),
  isDevelopment: getEnvVar('VITE_APP_ENV', 'development') === 'development',
  isProduction: getEnvVar('VITE_APP_ENV', 'development') === 'production',

  // Feature Flags
  enableMockApi: parseBool(getEnvVar('VITE_ENABLE_MOCK_API', 'false')),
  enableErrorSimulation: parseBool(getEnvVar('VITE_ENABLE_ERROR_SIMULATION', 'false')),
  enableDebugMode: parseBool(getEnvVar('VITE_ENABLE_DEBUG', 'false')),
};

/**
 * Validate required environment variables
 */
export const validateEnv = (): void => {
  const required = ['VITE_API_BASE_URL'];
  const missing = required.filter((key) => !import.meta.env[key]);

  if (missing.length > 0) {
    console.warn(
      `⚠️ Missing environment variables: ${missing.join(', ')}\n` +
      `Using fallback values. Create a .env file for custom configuration.`
    );
  }
};

// Auto-validate on import (only in development)
if (env.isDevelopment) {
  validateEnv();
}
