/**
 * Base utilities for service layer
 * Provides shared functions for both mock and real API implementations
 */

/**
 * Simulates network delay for mock API calls
 * @param ms - Delay duration in milliseconds
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Generates a unique ID for mock entities
 * Uses timestamp and random string for uniqueness
 */
export const generateId = (): string => {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 9);
  return `${timestamp}-${randomStr}`;
};

/**
 * Mock user ID constant for development
 */
export const MOCK_USER_ID = 'mock-user-001';

/**
 * Default network delay range for mock API calls (in milliseconds)
 */
export const MOCK_DELAY = {
  MIN: 150,
  MAX: 300,
  DEFAULT: 200,
};

