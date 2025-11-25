/**
 * Real API implementation of Authentication module
 * Handles user registration, login, profile management
 */

import { request, setAuthToken, setUserId, clearAuth } from './index';
import type {
  User,
  AuthResponse,
  RegisterInput,
  LoginInput,
  UpdateProfileInput,
} from '../types';

/**
 * Register a new user
 */
export const register = async (input: RegisterInput): Promise<AuthResponse> => {
  const response = await request<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: input,
  });

  // Store authentication data
  await setAuthToken(response.accessToken);
  await setUserId(response.user.id);

  return response;
};

/**
 * Login with email and password
 */
export const login = async (input: LoginInput): Promise<AuthResponse> => {
  const response = await request<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: input,
  });

  // Store authentication data
  await setAuthToken(response.accessToken);
  await setUserId(response.user.id);

  return response;
};

/**
 * Refresh access token
 */
export const refreshToken = async (token: string): Promise<AuthResponse> => {
  const response = await request<AuthResponse>('/api/auth/refresh', {
    method: 'POST',
    body: { refreshToken: token },
  });

  // Update stored token
  await setAuthToken(response.accessToken);

  return response;
};

/**
 * Get user profile
 * Uses x-user-id from request headers (automatically injected by HTTP client)
 */
export const getProfile = async (): Promise<User> => {
  return await request<User>('/api/auth/profile', {
    method: 'GET',
  });
};

/**
 * Update user profile
 * Uses x-user-id from request headers (automatically injected by HTTP client)
 */
export const updateProfile = async (
  input: UpdateProfileInput
): Promise<User> => {
  return await request<User>('/api/auth/profile', {
    method: 'PUT',
    body: input,
  });
};

/**
 * Logout (clear local storage)
 */
export const logout = async (): Promise<void> => {
  // Optionally call logout endpoint
  try {
    await request<void>('/api/auth/logout', {
      method: 'POST',
    });
  } catch (error) {
    // Ignore errors, we'll clear local storage anyway
    console.warn('Logout API call failed:', error);
  }

  // Clear authentication data
  await clearAuth();
};

/**
 * Real Auth API object
 */
export const realAuthAPI = {
  register,
  login,
  refreshToken,
  getProfile,
  updateProfile,
  logout,
};
