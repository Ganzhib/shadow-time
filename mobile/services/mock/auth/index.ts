/**
 * Mock implementation of Authentication API
 * Provides fake authentication for development and testing
 */

import { delay, generateId, MOCK_USER_ID } from '../../base';
import type {
  User,
  AuthResponse,
  RegisterInput,
  LoginInput,
  UpdateProfileInput,
} from '../../types';

// In-memory user storage
const users: Map<string, User & { password: string }> = new Map();
const tokens: Map<string, string> = new Map(); // token -> userId

// Initialize with a default user
const defaultUser: User & { password: string } = {
  id: MOCK_USER_ID,
  email: 'demo@shadowtime.app',
  password: 'password123',
  nickname: 'Demo User',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo',
  signature: 'Living in the moment 🌟',
  createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  updatedAt: new Date().toISOString(),
};

users.set(defaultUser.email, defaultUser);

/**
 * Generates a mock authentication token
 */
const generateToken = (userId: string, type: 'access' | 'refresh'): string => {
  const prefix = type === 'access' ? 'mock_access' : 'mock_refresh';
  return `${prefix}_${userId}_${generateId()}`;
};

/**
 * Removes password from user object
 */
const sanitizeUser = (user: User & { password: string }): User => {
  const { password, ...sanitized } = user;
  return sanitized;
};

/**
 * Register a new user
 */
export const register = async (input: RegisterInput): Promise<AuthResponse> => {
  await delay(200);

  // Check if email already exists
  if (users.has(input.email)) {
    throw new Error('Email already registered');
  }

  // Create new user
  const newUser: User & { password: string } = {
    id: generateId(),
    email: input.email,
    password: input.password,
    nickname: input.nickname || input.email.split('@')[0],
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${input.email}`,
    signature: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  users.set(input.email, newUser);

  // Generate tokens
  const accessToken = generateToken(newUser.id, 'access');
  const refreshToken = generateToken(newUser.id, 'refresh');
  tokens.set(accessToken, newUser.id);

  return {
    user: sanitizeUser(newUser),
    accessToken,
    refreshToken,
  };
};

/**
 * Login with email and password
 */
export const login = async (input: LoginInput): Promise<AuthResponse> => {
  await delay(200);

  // Find user
  const user = users.get(input.email);
  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Check password
  if (user.password !== input.password) {
    throw new Error('Invalid email or password');
  }

  // Generate tokens
  const accessToken = generateToken(user.id, 'access');
  const refreshToken = generateToken(user.id, 'refresh');
  tokens.set(accessToken, user.id);

  return {
    user: sanitizeUser(user),
    accessToken,
    refreshToken,
  };
};

/**
 * Refresh access token
 */
export const refreshToken = async (token: string): Promise<AuthResponse> => {
  await delay(150);

  // Extract userId from refresh token
  const parts = token.split('_');
  if (parts.length < 3 || parts[0] !== 'mock' || parts[1] !== 'refresh') {
    throw new Error('Invalid refresh token');
  }

  const userId = parts[2];

  // Find user by ID
  let foundUser: (User & { password: string }) | undefined;
  for (const user of users.values()) {
    if (user.id === userId) {
      foundUser = user;
      break;
    }
  }

  if (!foundUser) {
    throw new Error('User not found');
  }

  // Generate new tokens
  const accessToken = generateToken(foundUser.id, 'access');
  const newRefreshToken = generateToken(foundUser.id, 'refresh');
  tokens.set(accessToken, foundUser.id);

  return {
    user: sanitizeUser(foundUser),
    accessToken,
    refreshToken: newRefreshToken,
  };
};

/**
 * Get user profile
 */
export const getProfile = async (userId: string): Promise<User> => {
  await delay(150);

  // Find user by ID
  for (const user of users.values()) {
    if (user.id === userId) {
      return sanitizeUser(user);
    }
  }

  throw new Error('User not found');
};

/**
 * Update user profile
 */
export const updateProfile = async (
  userId: string,
  input: UpdateProfileInput
): Promise<User> => {
  await delay(200);

  // Find user by ID
  let foundUser: (User & { password: string }) | undefined;
  let userEmail: string | undefined;
  
  for (const [email, user] of users.entries()) {
    if (user.id === userId) {
      foundUser = user;
      userEmail = email;
      break;
    }
  }

  if (!foundUser || !userEmail) {
    throw new Error('User not found');
  }

  // Update user
  const updatedUser: User & { password: string } = {
    ...foundUser,
    ...input,
    updatedAt: new Date().toISOString(),
  };

  users.set(userEmail, updatedUser);

  return sanitizeUser(updatedUser);
};

/**
 * Logout (clear tokens)
 */
export const logout = async (): Promise<void> => {
  await delay(100);
  // In a real implementation, we would invalidate the token on the server
  // For mock, we just simulate the delay
  return;
};

/**
 * Mock Auth API object
 */
export const mockAuthAPI = {
  register,
  login,
  refreshToken,
  getProfile,
  updateProfile,
  logout,
};
