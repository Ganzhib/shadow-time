/**
 * Environment variable configuration helpers for service layer
 * Handles mock mode switching and API configuration
 */

import Constants from 'expo-constants';

/**
 * Gets an environment variable value
 * @param key - Environment variable key
 * @param defaultValue - Default value if not found
 */
const getEnvVar = (key: string, defaultValue?: string): string | undefined => {
  return Constants.expoConfig?.extra?.[key] ?? process.env[key] ?? defaultValue;
};

/**
 * Gets a boolean environment variable
 * @param key - Environment variable key
 * @param defaultValue - Default value if not found
 */
const getBoolEnvVar = (key: string, defaultValue: boolean = false): boolean => {
  const value = getEnvVar(key);
  if (value === undefined) return defaultValue;
  return value === 'true' || value === '1' || value === 'yes';
};

/**
 * Service layer configuration
 */
export const config = {
  /**
   * API base URL for real API calls
   */
  apiUrl: getEnvVar('EXPO_PUBLIC_API_URL', 'http://localhost:4000'),

  /**
   * Global mock mode flag
   * When true, all modules use mock implementations by default
   */
  useMock: getBoolEnvVar('EXPO_PUBLIC_USE_MOCK', true),

  /**
   * Authentication requirement flag
   * When true, all API requests require authentication headers
   * When false, authentication headers are not injected (useful for development/testing)
   * Default: true (authentication required)
   */
  requireAuth: getBoolEnvVar('EXPO_PUBLIC_REQUIRE_AUTH', true),

  /**
   * Per-module mock mode overrides
   * These take precedence over the global useMock flag
   */
  mockOverrides: {
    auth: getBoolEnvVar('EXPO_PUBLIC_USE_MOCK_AUTH'),
    diary: getBoolEnvVar('EXPO_PUBLIC_USE_MOCK_DIARY'),
    record: getBoolEnvVar('EXPO_PUBLIC_USE_MOCK_RECORD'),
    analytics: getBoolEnvVar('EXPO_PUBLIC_USE_MOCK_ANALYTICS'),
    theme: getBoolEnvVar('EXPO_PUBLIC_USE_MOCK_THEME'),
    weather: getBoolEnvVar('EXPO_PUBLIC_USE_MOCK_WEATHER'),
    atmosphere: getBoolEnvVar('EXPO_PUBLIC_USE_MOCK_ATMOSPHERE'),
  },
};

/**
 * Determines if a specific module should use mock mode
 * Module-specific configuration takes precedence over global setting
 * @param moduleName - Name of the module
 */
export const shouldUseMock = (
  moduleName: keyof typeof config.mockOverrides
): boolean => {
  const moduleOverride = getEnvVar(`EXPO_PUBLIC_USE_MOCK_${moduleName.toUpperCase()}`);
  
  // If module-specific override exists, use it
  if (moduleOverride !== undefined) {
    return getBoolEnvVar(`EXPO_PUBLIC_USE_MOCK_${moduleName.toUpperCase()}`);
  }
  
  // Otherwise, use global setting
  return config.useMock;
};

/**
 * Gets the full API endpoint URL
 * @param path - API endpoint path (e.g., '/api/auth/login')
 */
export const getApiUrl = (path: string): string => {
  const baseUrl = (config.apiUrl || 'http://localhost:4000').replace(/\/$/, ''); // Remove trailing slash
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const fullUrl = `${baseUrl}${cleanPath}`;
  
  // Log for debugging
  console.log('[Config] API URL:', fullUrl);
  
  return fullUrl;
};
