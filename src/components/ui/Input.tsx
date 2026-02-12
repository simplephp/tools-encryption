import React, { forwardRef } from 'react';
import { cn } from '../../lib/theme';

/**
 * Input size options
 */
export type InputSize = 'sm' | 'md' | 'lg';

/**
 * Input component props
 */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'children'> {
  /** Input size */
  size?: InputSize;
  /** Error state */
  error?: boolean;
  /** Error message to display */
  errorMessage?: string;
  /** Label text */
  label?: string;
  /** Helper text */
  helperText?: string;
  /** Left icon element */
  leftIcon?: React.ReactNode;
  /** Right icon element */
  rightIcon?: React.ReactNode;
  /** Container class name */
  containerClassName?: string;
  children?: never;
}

/**
 * Base input classes
 */
const baseClasses = [
  'w-full',
  'transition-all',
  'duration-150',
  'border',
  'rounded-lg',
  'text-slate-900',
  'dark:text-slate-100',
  'placeholder-slate-400',
  'focus:outline-none',
  'focus:ring-2',
  'focus:ring-offset-0',
  'disabled:opacity-50',
  'disabled:cursor-not-allowed',
];

/**
 * Size classes for input
 */
const sizeClasses: Record<InputSize, string> = {
  sm: cn('px-3', 'py-1.5', 'text-xs'),
  md: cn('px-3', 'py-2', 'text-sm'),
  lg: cn('px-4', 'py-2.5', 'text-base'),
};

/**
 * State classes for input
 */
const getStateClasses = (error: boolean, disabled: boolean) => {
  if (disabled) {
    return cn(
      'bg-slate-100',
      'dark:bg-slate-900/50',
      'border-slate-200',
      'dark:border-slate-700'
    );
  }
  if (error) {
    return cn(
      'bg-white',
      'dark:bg-slate-900/50',
      'border-red-500',
      'focus:ring-red-500',
      'focus:border-red-500'
    );
  }
  return cn(
    'bg-white',
    'dark:bg-slate-900/50',
    'border-slate-200',
    'dark:border-slate-600',
    'focus:ring-blue-500',
    'focus:border-blue-500',
    'hover:border-slate-300',
    'dark:hover:border-slate-500'
  );
};

/**
 * Icon wrapper size
 */
const iconSizeClasses: Record<InputSize, string> = {
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
};

/**
 * Input Component
 *
 * A flexible input component with labels, error states, and icons.
 * Follows the design system for consistent styling.
 *
 * @example
 * ```tsx
 * <Input label="Email" type="email" placeholder="Enter email" />
 * <Input
 *   label="Password"
 *   type="password"
 *   error={true}
 *   errorMessage="Password is required"
 *   leftIcon={<Lock />}
 * />
 * ```
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({
    size = 'md',
    error = false,
    errorMessage,
    label,
    helperText,
    leftIcon,
    rightIcon,
    disabled = false,
    containerClassName = '',
    className = '',
    id,
    ...props
  }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    return (
      <div className={cn('w-full', containerClassName)}>
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              'block',
              'text-xs',
              'font-semibold',
              'mb-2',
              error
                ? 'text-red-600 dark:text-red-400'
                : 'text-slate-700 dark:text-slate-300'
            )}
          >
            {label}
          </label>
        )}

        {/* Input Wrapper */}
        <div className="relative">
          {/* Left Icon */}
          {leftIcon && (
            <div className={cn(
              'absolute',
              'left-3',
              'top-1/2',
              '-translate-y-1/2',
              'text-slate-400',
              'pointer-events-none',
              iconSizeClasses[size]
            )}>
              {leftIcon}
            </div>
          )}

          {/* Input */}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={error}
            aria-describedby={error ? errorId : helperText ? helperId : undefined}
            className={cn(
              ...baseClasses,
              sizeClasses[size],
              getStateClasses(error, disabled),
              leftIcon ? 'pl-10' : '',
              rightIcon ? 'pr-10' : '',
              className
            )}
            disabled={disabled}
            {...props}
          />

          {/* Right Icon */}
          {rightIcon && (
            <div className={cn(
              'absolute',
              'right-3',
              'top-1/2',
              '-translate-y-1/2',
              'text-slate-400',
              'pointer-events-none',
              iconSizeClasses[size]
            )}>
              {rightIcon}
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && errorMessage && (
          <p id={errorId} className={cn(
            'mt-1.5',
            'text-xs',
            'text-red-600',
            'dark:text-red-400',
            'flex',
            'items-center',
            'gap-1'
          )}>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {errorMessage}
          </p>
        )}

        {/* Helper Text */}
        {!error && helperText && (
          <p id={helperId} className={cn(
            'mt-1.5',
            'text-xs',
            'text-slate-500',
            'dark:text-slate-400'
          )}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
