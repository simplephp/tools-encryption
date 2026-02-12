import React from 'react';
import * as LucideIcons from 'lucide-react';
import { iconSizes } from '../../lib/theme';

/**
 * Available icon names from Lucide React
 * Maps icon string names to Lucide icon components
 */
export type IconName =
  | 'Lock' | 'Key' | 'Shield' | 'Layers' | 'File' | 'Folder'
  | 'Copy' | 'Save' | 'Download' | 'Trash' | 'Plus' | 'Minus'
  | 'Check' | 'X' | 'AlertCircle' | 'CheckCircle' | 'Info'
  | 'Search' | 'Settings' | 'Menu' | 'XCircle' | 'Loader'
  | 'Eye' | 'EyeOff' | 'RefreshCw' | 'Upload' | 'FolderOpen'
  | 'ChevronDown' | 'ChevronUp' | 'ChevronLeft' | 'ChevronRight'
  | 'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight'
  | 'Home' | 'User' | 'Users' | 'Calendar' | 'Clock'
  | 'Star' | 'StarOff' | 'Heart' | 'HeartOff'
  | 'Filter' | 'SortAsc' | 'SortDesc'
  | 'Play' | 'Pause' | 'Stop' | 'SkipBack' | 'SkipForward'
  | 'Volume2' | 'VolumeX' | 'Mute'
  | 'Wifi' | 'WifiOff' | 'Battery' | 'BatteryCharging'
  | 'Sun' | 'Moon' | 'Cloud' | 'CloudRain' | 'Snow'
  | 'MapPin' | 'Navigation' | 'Compass'
  | 'Scissors' | 'Paperclip' | 'Link' | 'Unlink'
  | 'Bold' | 'Italic' | 'Underline' | 'Strikethrough'
  | 'AlignLeft' | 'AlignCenter' | 'AlignRight' | 'AlignJustify'
  | 'List' | 'ListOrdered' | 'Indent' | 'Outdent'
  | 'Image' | 'Film' | 'Music' | 'Mic' | 'Video'
  | 'Code' | 'Terminal' | 'Cpu' | 'HardDrive'
  | 'Database' | 'Server' | 'CloudCog'
  | 'GitBranch' | 'GitCommit' | 'GitPullRequest' | 'GitMerge'
  | 'MessageSquare' | 'Mail' | 'Send' | 'AtSign'
  | 'Phone' | 'PhoneCall' | 'PhoneIncoming' | 'PhoneOutgoing'
  | 'Globe' | 'Linkedin' | 'Github' | 'Twitter'
  | 'Rss' | 'Share2' | 'Share'
  | 'Printer' | 'Fax' | 'FileText' | 'FileCode'
  | 'Archive' | 'Inbox' | 'SendToBack' | 'BringToFront'
  | 'Package' | 'ShoppingCart' | 'CreditCard'
  | 'DollarSign' | 'Euro' | 'PoundSterling' | 'Yen'
  | 'TrendingUp' | 'TrendingDown' | 'BarChart' | 'PieChart'
  | 'Activity' | 'Zap' | 'Bell' | 'BellOff'
  | 'Flag' | 'FlagOff' | 'Bookmark' | 'BookmarkOff';

/**
 * Available icon sizes matching the design system
 */
export type IconSizeType = 'xs' | 'sm' | 'md' | 'base' | 'lg' | 'xl';

/**
 * Icon color options
 */
export type IconColor =
  | 'primary'     // Primary brand color (blue)
  | 'success'     // Success color (emerald)
  | 'warning'     // Warning color (amber)
  | 'error'       // Error color (red)
  | 'neutral'     // Neutral color (slate)
  | 'inherit'    // Inherit from parent text color
  | 'white';      // White color

/**
 * Icon component props
 */
export interface IconProps {
  /** Icon name from the available set */
  name: IconName;
  /** Icon size from design system */
  size?: IconSizeType;
  /** Icon color variant */
  color?: IconColor;
  /** Additional CSS classes */
  className?: string;
  /** Stroke width (default: 2) */
  strokeWidth?: number;
}

/**
 * Size to pixel mapping
 */
const sizeMap: Record<IconSizeType, number> = {
  xs: iconSizes.xs,    // 14px
  sm: iconSizes.sm,    // 16px
  md: 18,             // 18px
  base: iconSizes.base, // 20px
  lg: iconSizes.lg,    // 24px
  xl: iconSizes.xl,    // 28px
};

/**
 * Color to Tailwind class mapping
 */
const colorClasses: Record<IconColor, string> = {
  primary: 'text-blue-500 dark:text-blue-400',
  success: 'text-emerald-500 dark:text-emerald-400',
  warning: 'text-amber-500 dark:text-amber-400',
  error: 'text-red-500 dark:text-red-400',
  neutral: 'text-slate-500 dark:text-slate-400',
  inherit: '',
  white: 'text-white',
};
/**
 * Icon Component
 *
 * A wrapper around Lucide React icons that provides consistent
 * sizing and coloring based on the design system.
 *
 * @example
 * ```tsx
 * <Icon name="Lock" size="lg" color="primary" />
 * <Icon name="Check" size="sm" color="success" />
 * <Icon name="Trash" size="base" color="error" />
 * ```
 */
export const Icon: React.FC<IconProps> = ({
  name,
  size = 'base',
  color = 'inherit',
  className = '',
  strokeWidth = 2,
}) => {
  // Get the Lucide icon component
  const IconComponent = LucideIcons[name as keyof typeof LucideIcons] as React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in Lucide React`);
    return null;
  }

  const sizePx = sizeMap[size];
  const colorClass = colorClasses[color];

  return (
    <IconComponent
      size={sizePx}
      strokeWidth={strokeWidth}
      className={colorClass || className}
    />
  );
};

Icon.displayName = 'Icon';
