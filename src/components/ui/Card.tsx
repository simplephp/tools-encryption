import React from 'react';
import { cn } from '../../lib/theme';

/**
 * Card elevation options
 */
export type CardElevation = 'none' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Card component props
 */
export interface CardProps {
  /** Card content */
  children: React.ReactNode;
  /** Elevation level (shadow) */
  elevation?: CardElevation;
  /** Padding amount */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Hoverable state */
  hoverable?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Click handler */
  onClick?: () => void;
  /** HTML tag to render */
  as?: 'div' | 'section' | 'article' | 'aside';
}

/**
 * Elevation shadow classes
 */
const elevationClasses: Record<CardElevation, string> = {
  none: '',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
};

/**
 * Padding classes
 */
const paddingClasses: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

/**
 * Hover effect classes
 */
const hoverClasses = cn(
  'transition-all',
  'duration-200',
  'hover:shadow-lg',
  'hover:-translate-y-0.5',
  'cursor-pointer',
  'active:translate-y-0'
);

/**
 * Card Component
 *
 * A container component with consistent elevation, padding, and borders.
 * Provides visual grouping and hierarchy for content.
 *
 * @example
 * ```tsx
 * <Card elevation="md" padding="lg">
 *   <h2>Title</h2>
 *   <p>Content goes here</p>
 * </Card>
 *
 * <Card hoverable onClick={handleClick}>
 *   Clickable card content
 * </Card>
 * ```
 */
export const Card: React.FC<CardProps> = ({
  children,
  elevation = 'md',
  padding = 'md',
  hoverable = false,
  className = '',
  onClick,
  as: Component = 'div',
}) => {
  return (
    <Component
      className={cn(
        // Base styles
        'bg-white',
        'dark:bg-slate-800',
        'rounded-lg',
        'border',
        'border-slate-200',
        'dark:border-slate-700',
        // Elevation
        elevationClasses[elevation],
        // Padding
        paddingClasses[padding],
        // Hover effects
        hoverable && hoverClasses,
        // Custom classes
        className
      )}
      onClick={onClick}
    >
      {children}
    </Component>
  );
};

Card.displayName = 'Card';

/**
 * CardHeader component for the title section of a card
 */
export interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={cn('mb-4', className)}>
      {children}
    </div>
  );
};

CardHeader.displayName = 'CardHeader';

/**
 * CardTitle component for card titles
 */
export interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const CardTitle: React.FC<CardTitleProps> = ({
  children,
  className = '',
}) => {
  return (
    <h3 className={cn(
      'text-base',
      'font-semibold',
      'text-slate-800',
      'dark:text-slate-100',
      className
    )}>
      {children}
    </h3>
  );
};

CardTitle.displayName = 'CardTitle';

/**
 * CardDescription component for card descriptions
 */
export interface CardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export const CardDescription: React.FC<CardDescriptionProps> = ({
  children,
  className = '',
}) => {
  return (
    <p className={cn(
      'text-sm',
      'text-slate-500',
      'dark:text-slate-400',
      'mt-1',
      className
    )}>
      {children}
    </p>
  );
};

CardDescription.displayName = 'CardDescription';

/**
 * CardContent component for the main content area
 */
export interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export const CardContent: React.FC<CardContentProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={cn('space-y-3', className)}>
      {children}
    </div>
  );
};

CardContent.displayName = 'CardContent';

/**
 * CardFooter component for the bottom section of a card
 */
export interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const CardFooter: React.FC<CardFooterProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={cn(
      'mt-4',
      'pt-4',
      'border-t',
      'border-slate-200',
      'dark:border-slate-700',
      'flex',
      'items-center',
      'gap-2',
      className
    )}>
      {children}
    </div>
  );
};

CardFooter.displayName = 'CardFooter';
