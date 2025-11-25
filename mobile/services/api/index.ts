/**
 * HTTP client for real API calls
 * Handles authentication, headers, and error handling
 */

import { getApiUrl, config } from '../config';
import * as secureStorage from '../secureStorage';
import type { RequestOptions, APIError } from '../types';

// Storage keys
const TOKEN_KEY = '@shadow_time_token';
const USER_ID_KEY = '@shadow_time_user_id';

/**
 * Creates an API error with proper formatting
 */
const createAPIError = (
  message: string,
  status?: number,
  body?: any,
  code?: string
): APIError => {
  const error = new Error(message) as APIError;
  error.status = status;
  error.body = body;
  error.code = code;
  return error;
};

/**
 * Builds query string from parameters
 */
const buildQueryString = (params?: Record<string, any>): string => {
  if (!params || Object.keys(params).length === 0) return '';
  
  const queryParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      queryParams.append(key, String(value));
    }
  });
  
  const queryString = queryParams.toString();
  return queryString ? `?${queryString}` : '';
};

/**
 * Makes an HTTP request to the API
 * Automatically injects authentication headers
 * 
 * @param endpoint - API endpoint path (e.g., '/auth/login')
 * @param options - Request options
 * @returns Promise with response data
 * @throws APIError on failure
 */
export async function request<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const {
    method = 'GET',
    headers = {},
    body,
    params,
  } = options;

  try {
    // Build headers
    const requestHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
      ...headers,
    };

    // Inject authentication headers if required
    if (config.requireAuth) {
      // Get authentication token and user ID from secure storage
      const token = await secureStorage.getItem(TOKEN_KEY);
      const userId = await secureStorage.getItem(USER_ID_KEY);

      if (token) {
        requestHeaders['Authorization'] = `Bearer ${token}`;
      }
      if (userId) {
        requestHeaders['x-user-id'] = userId;
      }
    }

    // Build URL with query parameters
    const queryString = buildQueryString(params);
    const url = getApiUrl(endpoint) + queryString;

    // Log request details for debugging
    console.log('[HTTP Client] Request:', {
      method,
      url,
      endpoint,
      params,
      hasBody: !!body,
      requireAuth: config.requireAuth,
      hasToken: !!requestHeaders['Authorization'],
      hasUserId: !!requestHeaders['x-user-id'],
    });

    // Make request
    const response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: body ? JSON.stringify(body) : undefined,
    });

    console.log('[HTTP Client] Response:', {
      status: response.status,
      ok: response.ok,
      url,
    });

    // Parse response
    let responseData: any;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      responseData = await response.json();
    } else {
      responseData = await response.text();
    }

    // Handle errors
    if (!response.ok) {
      // Handle 401 Unauthorized (token expiration)
      if (response.status === 401) {
        throw createAPIError(
          'Authentication failed. Please login again.',
          401,
          responseData,
          'UNAUTHORIZED'
        );
      }

      // Handle other HTTP errors
      const errorMessage = 
        responseData?.message || 
        responseData?.error || 
        `HTTP ${response.status}: ${response.statusText}`;
      
      throw createAPIError(
        errorMessage,
        response.status,
        responseData,
        responseData?.code
      );
    }

    return responseData as T;
  } catch (error) {
    // If it's already an APIError, rethrow it
    if ((error as APIError).status !== undefined) {
      throw error;
    }

    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw createAPIError(
        'Network error. Please check your connection.',
        undefined,
        undefined,
        'NETWORK_ERROR'
      );
    }

    // Handle other errors
    throw createAPIError(
      error instanceof Error ? error.message : 'An unknown error occurred',
      undefined,
      undefined,
      'UNKNOWN_ERROR'
    );
  }
}

/**
 * Makes a file upload request using FormData
 * Automatically injects authentication headers
 * 
 * @param endpoint - API endpoint path
 * @param formData - FormData object with file and other fields
 * @returns Promise with response data
 * @throws APIError on failure
 */
export async function uploadRequest<T>(
  endpoint: string,
  formData: FormData
): Promise<T> {
  try {
    // Build headers (don't set Content-Type for FormData, browser will set it with boundary)
    const requestHeaders: Record<string, string> = {};

    // Inject authentication headers if required
    if (config.requireAuth) {
      // Get authentication token and user ID from secure storage
      const token = await secureStorage.getItem(TOKEN_KEY);
      const userId = await secureStorage.getItem(USER_ID_KEY);

      if (token) {
        requestHeaders['Authorization'] = `Bearer ${token}`;
      }
      if (userId) {
        requestHeaders['x-user-id'] = userId;
      }
    }

    // Build URL
    const url = getApiUrl(endpoint);

    // Make request
    const response = await fetch(url, {
      method: 'POST',
      headers: requestHeaders,
      body: formData,
    });

    // Parse response
    let responseData: any;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      responseData = await response.json();
    } else {
      responseData = await response.text();
    }

    // Handle errors
    if (!response.ok) {
      // Handle 401 Unauthorized
      if (response.status === 401) {
        throw createAPIError(
          'Authentication failed. Please login again.',
          401,
          responseData,
          'UNAUTHORIZED'
        );
      }

      // Handle other HTTP errors
      const errorMessage = 
        responseData?.message || 
        responseData?.error || 
        `HTTP ${response.status}: ${response.statusText}`;
      
      throw createAPIError(
        errorMessage,
        response.status,
        responseData,
        responseData?.code
      );
    }

    return responseData as T;
  } catch (error) {
    // If it's already an APIError, rethrow it
    if ((error as APIError).status !== undefined) {
      throw error;
    }

    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw createAPIError(
        'Network error. Please check your connection.',
        undefined,
        undefined,
        'NETWORK_ERROR'
      );
    }

    // Handle other errors
    throw createAPIError(
      error instanceof Error ? error.message : 'An unknown error occurred',
      undefined,
      undefined,
      'UNKNOWN_ERROR'
    );
  }
}

/**
 * Helper function to store authentication token
 */
export async function setAuthToken(token: string): Promise<void> {
  await secureStorage.setItem(TOKEN_KEY, token);
}

/**
 * Helper function to store user ID
 */
export async function setUserId(userId: string): Promise<void> {
  await secureStorage.setItem(USER_ID_KEY, userId);
}

/**
 * Helper function to clear authentication data
 */
export async function clearAuth(): Promise<void> {
  await secureStorage.deleteMultiple([TOKEN_KEY, USER_ID_KEY]);
}

/**
 * Helper function to get current auth token
 */
export async function getAuthToken(): Promise<string | null> {
  return await secureStorage.getItem(TOKEN_KEY);
}

/**
 * Helper function to get current user ID
 */
export async function getUserId(): Promise<string | null> {
  return await secureStorage.getItem(USER_ID_KEY);
}

/**
 * Helper function to check if authentication is required
 */
export function isAuthRequired(): boolean {
  return config.requireAuth;
}

// ============================================================================
// Real API Module Exports
// ============================================================================

import { realAuthAPI } from './auth';
import { realDiaryAPI } from './diary';
import { realRecordAPI } from './record';
import { realAnalyticsAPI } from './analytics';
import { realThemeAPI } from './theme';
import { realWeatherAPI } from './weather';
import { realAtmosphereAPI } from './atmosphere';

/**
 * Aggregated real API object
 */
export const realAPI = {
  auth: realAuthAPI,
  diary: realDiaryAPI,
  record: realRecordAPI,
  analytics: realAnalyticsAPI,
  theme: realThemeAPI,
  weather: realWeatherAPI,
  atmosphere: realAtmosphereAPI,
};
