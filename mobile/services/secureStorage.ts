/**
 * Secure storage wrapper using expo-secure-store
 * Provides encrypted storage for sensitive data like authentication tokens
 */

import * as SecureStore from 'expo-secure-store';

/**
 * Stores a value securely
 * @param key - Storage key
 * @param value - Value to store
 */
export async function setItem(key: string, value: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(key, value);
  } catch (error) {
    console.error(`Failed to store item with key "${key}":`, error);
    throw error;
  }
}

/**
 * Retrieves a value from secure storage
 * @param key - Storage key
 * @returns The stored value or null if not found
 */
export async function getItem(key: string): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(key);
  } catch (error) {
    console.error(`Failed to retrieve item with key "${key}":`, error);
    return null;
  }
}

/**
 * Deletes a value from secure storage
 * @param key - Storage key
 */
export async function deleteItem(key: string): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch (error) {
    console.error(`Failed to delete item with key "${key}":`, error);
    throw error;
  }
}

/**
 * Deletes multiple values from secure storage
 * @param keys - Array of storage keys
 */
export async function deleteMultiple(keys: string[]): Promise<void> {
  try {
    await Promise.all(keys.map(key => SecureStore.deleteItemAsync(key)));
  } catch (error) {
    console.error('Failed to delete multiple items:', error);
    throw error;
  }
}
