/**
 * Global Settings Module
 *
 * Centralized settings management for the encryption tool.
 * Handles global preferences like key directory using Tauri's preference store.
 */

import { getKeysDirectory, saveKeysDirPreference, loadKeysDirPreference } from './tauri';

/**
 * Global settings interface
 */
export interface GlobalSettings {
  /** The global key directory path, or null if using default */
  keyDirectory: string | null;
}

/**
 * In-memory cache for settings
 */
let settingsCache: GlobalSettings | null = null;

/**
 * Get all global settings
 * Loads from Tauri preference store with caching
 *
 * @returns Promise<GlobalSettings> The current global settings
 */
export async function getGlobalSettings(): Promise<GlobalSettings> {
  // Return cached settings if available
  if (settingsCache) {
    return settingsCache;
  }

  try {
    const [defaultDir, prefDir] = await Promise.all([
      getKeysDirectory(),
      loadKeysDirPreference(),
    ]);

    settingsCache = {
      keyDirectory: prefDir || defaultDir,
    };

    return settingsCache;
  } catch (err) {
    console.error('Failed to load global settings:', err);
    // Return default settings on error
    const defaultDir = await getKeysDirectory().catch(() => '~/.tools-encryption/keys');
    return {
      keyDirectory: defaultDir,
    };
  }
}

/**
 * Set the global key directory
 * Saves to Tauri preference store and updates cache
 *
 * @param dir - The directory path to set as the global key directory
 * @returns Promise<void>
 */
export async function setKeyDirectory(dir: string): Promise<void> {
  await saveKeysDirPreference(dir);

  // Update cache
  if (settingsCache) {
    settingsCache.keyDirectory = dir;
  }
}

/**
 * Clear the settings cache
 * Call this when settings change externally
 */
export function clearSettingsCache(): void {
  settingsCache = null;
}

/**
 * React hook for using key directory in components
 *
 * @returns [keyDirectory, setKeyDirectory] tuple
 *   - keyDirectory: current key directory path
 *   - setKeyDirectory: function to update the key directory
 *
 * @example
 * ```tsx
 * const [keyDir, setKeyDir] = useKeyDirectory();
 * ```
 */
export async function useKeyDirectoryValue(): Promise<string> {
  const settings = await getGlobalSettings();
  return settings.keyDirectory || '~/.tools-encryption/keys';
}
