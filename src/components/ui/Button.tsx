import React from 'react';
import { cn } from '../../lib/theme';

/**
 * Button variant options
 */
export type ButtonVariant =
  | 'primary'    // Main action button with gradient
  | 'secondary'  // Secondary action with solid background
  | 'ghost'      // Transparent background, subtle hover
  | 'danger'     // Destructive action with red gradient
  | 'success';   // Success action with green gradient

/**
 * Button size options
 */
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * Button component props
 */
export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Button variant */
  variant?: ButtonVariant;
  /** Button size */
  size?: ButtonSize;
  /** Full width button */
  fullWidth?: boolean;
  /** Loading state */
  isLoading?: boolean;
  /** Left icon element */
  leftIcon?: React.ReactNode;
  /** Right icon element */
  rightIcon?: React.ReactNode;
  /** Child content */
  children?: React.ReactNode;
}

/**
 * Base button classes
 */
const baseClasses = [
  'inline-flex',
  'items-center',
  'justify-center',
  'gap-2',
  'font-medium',
  'rounded-lg',
  'transition-all',
  'duration-150',
  'focus-visible:outline-none',
  'focus-visible:ring-2',
  'focus-visible:ring-offset-2',
  'disabled:opacity-50',
  'disabled:cursor-not-allowed',
  'disabled:pointer-events-none',
];

/**
 * Variant classes
 */
const variantClasses: Record<ButtonVariant, string> = {
  primary: cn(
    'bg-gradient-to-r',
    'from-blue-500',
    'to-indigo-600',
    'hover:from-blue-600',
    'hover:to-indigo-700',
    'text-white',
    'shadow-sm',
    'focus-visible:ring-blue-500'
  ),
  secondary: cn(
    'bg-slate-100',
    'dark:bg-slate-700',
    'hover:bg-slate-200',
    'dark:hover:bg-slate-600',
    'text-slate-700',
    'dark:text-slate-300',
    'focus-visible:ring-slate-500'
  ),
  ghost: cn(
    'bg-transparent',
    'hover:bg-slate-100',
    'dark:hover:bg-slate-800',
    'text-slate-600',
    'dark:text-slate-400',
    'focus-visible:ring-slate-500'
  ),
  danger: cn(
    'bg-gradient-to-r',
    'from-red-500',
    'to-rose-600',
    'hover:from-red-600',
    'hover:to-rose-700',
    'text-white',
    'shadow-sm',
    'focus-visible:ring-red-500'
  ),
  success: cn(
    'bg-gradient-to-r',
    'from-emerald-500',
    'to-teal-500',
    'hover:from-emerald-600',
    'hover:to-teal-600',
    'text-white',
    'shadow-sm',
    'focus-visible:ring-emerald-500'
  ),
};

/**
 * Size classes (padding and text size)
 */
const sizeClasses: Record<ButtonSize, string> = {
  sm: cn('px-3', 'py-1.5', 'text-xs'),
  md: cn('px-4', 'py-2', 'text-sm'),
  lg: cn('px-5', 'py-2.5', 'text-base'),
};

/**
 * Icon size based on button size
 */
const iconSizeClasses: Record<ButtonSize, string> = {
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
};

/**
 * Button Component
 *
 * A versatile button component with multiple variants, sizes, and states.
 * Follows the design system for consistent styling.
 *
 * @example
 * ```tsx
 * <Button variant="primary" size="md">Click me</Button>
 * <Button variant="danger" size="sm" leftIcon={<Trash />}>Delete</Button>
 * <Button variant="ghost" isLoading>Loading...</Button>
 * ```
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  className = '',
  children,
  ...props
}) => {
  const isDisabled = disabled || isLoading;

  return (
    <button
      className={cn(
        ...baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={isDisabled}
      {...props}
    >
      {isLoading ? (
        <>
          <svg
            className={cn('animate-spin', iconSizeClasses[size])}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>{typeof children === 'string' ? '处理中...' : children}</span>
        </>
      ) : (
        <>
          {leftIcon && <span className={cn('shrink-0', iconSizeClasses[size])}>{leftIcon}</span>}
          {children}
          {rightIcon && <span className={cn('shrink-0', iconSizeClasses[size])}>{rightIcon}</span>}
        </>
      )}
    </button>
  );
};

Button.displayName = 'Button';
