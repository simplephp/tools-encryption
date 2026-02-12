/**
 * Design System Theme Constants and Utilities
 *
 * This module provides the core theme tokens and utilities for the application.
 * It defines the type scale, spacing scale, color palette, and other design tokens.
 *
 * ## Design System Tokens
 *
 * ### Type Scale
 * - Based on 12px base with major third (1.250) ratio
 * - Sizes: 12px (xs), 14px (sm), 16px (base), 20px (lg), 24px (xl), 30px (2xl), 36px (3xl)
 * - Usage: `text-xs`, `text-sm`, `text-base`, etc. (Tailwind classes)
 *
 * ### Spacing Scale
 * - Based on 4px base unit for consistent rhythm
 * - Values: 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 (px)
 * - Usage: `p-3`, `gap-4`, `mt-6`, etc. (Tailwind classes)
 *
 * ### Border Radius
 * - Values: 0 (none), 4px (sm), 8px (base), 12px (lg), 16px (xl), 9999px (full)
 * - Usage: `rounded-none`, `rounded-sm`, `rounded`, `rounded-lg`, etc. (Tailwind classes)
 *
 * ### Icon Sizes
 * - Values: 14px (xs), 16px (sm), 20px (base), 24px (lg), 28px (xl)
 * - Usage with Icon component: `<Icon name="Lock" size="sm" />`
 *
 * ### Color Palette
 * - Primary (Blue): Main actions, links, highlights
 * - Success (Emerald): Positive states, confirmations
 * - Warning (Amber): Caution states, warnings
 * - Error (Red): Destructive actions, errors
 * - Neutral (Slate): Text, borders, backgrounds
 *
 * ### Theme Support
 * - Light mode: Light backgrounds, dark text
 * - Dark mode: Dark backgrounds, light text
 * - Toggle via adding/removing `dark` class on root element
 */

/**
 * Type scale based on 12px base with major third (1.250) ratio
 */
export const typeScale = {
  xs: 12,   // 12px - smallest text
  sm: 14,   // 14px - small text, labels
  base: 16, // 16px - default body text
  lg: 20,   // 20px - large text, subtitles
  xl: 24,   // 24px - headings
  '2xl': 30, // 30px - large headings
  '3xl': 36, // 36px - page titles
} as const;

export type TypeScale = typeof typeScale[keyof typeof typeScale];

/**
 * Spacing scale based on 4px base unit
 */
export const spacingScale = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
} as const;

export type SpacingScale = typeof spacingScale[keyof typeof spacingScale];

/**
 * Border radius scale
 */
export const borderRadius = {
  none: 0,
  sm: 4,
  base: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export type BorderRadius = typeof borderRadius[keyof typeof borderRadius];

/**
 * Icon sizes
 */
export const iconSizes = {
  xs: 14,
  sm: 16,
  base: 20,
  lg: 24,
  xl: 28,
} as const;

export type IconSize = typeof iconSizes[keyof typeof iconSizes];

/**
 * Color palette - semantic mapping
 */
export const colors = {
  // Primary - blue gradient
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },
  // Success - emerald
  success: {
    50: '#ecfdf5',
    100: '#d1fae5',
    200: '#a7f3d0',
    300: '#6ee7b7',
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
    700: '#047857',
    800: '#065f46',
    900: '#064e3b',
  },
  // Warning - amber
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
  // Error - red
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
  // Neutral - slate
  neutral: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
} as const;

/**
 * Theme mode type
 */
export type ThemeMode = 'light' | 'dark';

/**
 * Get color value for a theme mode
 */
export function getThemeColor(mode: ThemeMode): {
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
} {
  if (mode === 'light') {
    return {
      background: colors.neutral[50],
      surface: '#ffffff',
      textPrimary: colors.neutral[900],
      textSecondary: colors.neutral[500],
      border: colors.neutral[200],
    };
  }
  return {
    background: colors.neutral[900],
    surface: colors.neutral[800],
    textPrimary: colors.neutral[100],
    textSecondary: colors.neutral[400],
    border: colors.neutral[700],
  };
}

/**
 * CSS class utility function
 * Combines multiple class names into a single string, filtering out falsy values.
 *
 * @param classes - Array of class names (strings, undefined, false, null)
 * @returns Combined class string
 */
export function cn(...classes: (string | boolean | undefined | null | number)[]): string {
  return classes.filter(Boolean).join(' ');
}
