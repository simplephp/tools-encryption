import React from 'react';
import { cn } from '../../lib/theme';

/**
 * Badge variant options
 */
export type BadgeVariant =
  | 'default'   // Neutral gray
  | 'primary'   // Primary blue
  | 'success'   // Success green
  | 'warning'   // Warning amber
  | 'error';    // Error red

/**
 * Badge size options
 */
export type BadgeSize = 'xs' | 'sm';

/**
 * Badge component props
 */
export interface BadgeProps {
  /** Badge content */
  children?: React.ReactNode;
  /** Badge variant */
  variant?: BadgeVariant;
  /** Badge size */
  size?: BadgeSize;
  /** Additional CSS classes */
  className?: string;
  /** Dot indicator style (no text) */
  dot?: boolean;
}

/**
 * Base badge classes
 */
const baseClasses = [
  'inline-flex',
  'items-center',
  'justify-center',
  'font-medium',
  'rounded-full',
  'transition-colors',
  'duration-150',
];

/**
 * Size classes for badge
 */
const sizeClasses: Record<BadgeSize, string> = {
  xs: cn('text-[10px]', 'px-1.5', 'py-0.5'),
  sm: cn('text-xs', 'px-2', 'py-1'),
};

/**
 * Dot size classes
 */
const dotSizeClasses: Record<BadgeSize, string> = {
  xs: 'w-1.5 h-1.5',
  sm: 'w-2 h-2',
};

/**
 * Variant classes for badge background and text
 */
const variantClasses: Record<BadgeVariant, string> = {
  default: cn(
    'bg-slate-100',
    'dark:bg-slate-700',
    'text-slate-600',
    'dark:text-slate-400'
  ),
  primary: cn(
    'bg-blue-50',
    'dark:bg-blue-900/30',
    'text-blue-600',
    'dark:text-blue-400',
    'ring-1',
    'ring-blue-500'
  ),
  success: cn(
    'bg-emerald-50',
    'dark:bg-emerald-900/30',
    'text-emerald-600',
    'dark:text-emerald-400',
    'ring-1',
    'ring-emerald-500'
  ),
  warning: cn(
    'bg-amber-50',
    'dark:bg-amber-900/30',
    'text-amber-600',
    'dark:text-amber-400',
    'ring-1',
    'ring-amber-500'
  ),
  error: cn(
    'bg-red-50',
    'dark:bg-red-900/30',
    'text-red-600',
    'dark:text-red-400',
    'ring-1',
    'ring-red-500'
  ),
};

/**
 * Badge Component
 *
 * A small label or indicator component for displaying status,
 * counts, or categories. Supports pill-shaped appearance.
 *
 * @example
 * ```tsx
 * <Badge variant="success">Active</Badge>
 * <Badge variant="primary" size="xs">New</Badge>
 * <Badge variant="error" dot />
 * <Badge variant="warning">3 pending</Badge>
 * ```
 */
export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
  dot = false,
}) => {
  if (dot) {
    return (
      <span
        className={cn(
          'rounded-full',
          variantClasses[variant],
          dotSizeClasses[size],
          className
        )}
        aria-hidden="true"
      />
    );
  }

  return (
    <span
      className={cn(
        ...baseClasses,
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
};

Badge.displayName = 'Badge';

/**
 * StatusBadge - A specialized badge for status indicators
 */
export interface StatusBadgeProps {
  /** Status text */
  status: string;
  /** Status type */
  type?: 'online' | 'offline' | 'busy' | 'away' | 'error';
  /** Show dot indicator */
  showDot?: boolean;
  /** Additional CSS classes */
  className?: string;
}

const statusVariantMap: Record<NonNullable<StatusBadgeProps['type']>, BadgeVariant> = {
  online: 'success',
  offline: 'default',
  busy: 'error',
  away: 'warning',
  error: 'error',
};

/**
 * StatusBadge Component
 *
 * A pre-configured badge for common status states.
 *
 * @example
 * ```tsx
 * <StatusBadge status="Online" type="online" showDot />
 * <StatusBadge status="Offline" type="offline" />
 * <StatusBadge status="Error" type="error" showDot />
 * ```
 */
export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  type = 'offline',
  showDot = false,
  className = '',
}) => {
  return (
    <span className={cn('inline-flex', 'items-center', 'gap-1.5', className)}>
      {showDot && (
        <Badge variant={statusVariantMap[type]} dot size="xs" />
      )}
      <span className={cn(
        'text-xs',
        'font-medium',
        type === 'online' && 'text-emerald-600 dark:text-emerald-400',
        type === 'offline' && 'text-slate-500 dark:text-slate-400',
        type === 'busy' && 'text-red-600 dark:text-red-400',
        type === 'away' && 'text-amber-600 dark:text-amber-400',
        type === 'error' && 'text-red-600 dark:text-red-400'
      )}>
        {status}
      </span>
    </span>
  );
};

StatusBadge.displayName = 'StatusBadge';
