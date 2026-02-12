## Why

The current desktop encryption tool's UI suffers from inconsistent font sizing (ranging from 9px to 16px), basic inline SVG icons, and a lack of visual hierarchy. This results in a cramped interface that feels unpolished and harder to use than necessary. A comprehensive UI/UX redesign is needed to create a modern, cohesive, and professional appearance that matches the application's security-focused purpose.

## What Changes

- **Typography System**: Replace inconsistent font sizes with a systematic type scale using a modern Chinese-compatible font (e.g., Noto Sans SC or system fonts with proper fallbacks)
- **Icon System**: Replace inline SVG icons with a consistent icon library (Lucide React or Heroicons) for unified visual language
- **Color & Theme**: Establish a cohesive color palette with proper contrast ratios for accessibility, refined dark mode support
- **Layout Improvements**:
  - Increase sidebar width and improve navigation hierarchy
  - Add proper spacing and visual rhythm throughout
  - Improve card designs with consistent shadows and borders
  - Add subtle animations and micro-interactions
- **Component Refactoring**: Create reusable UI components for consistency (buttons, inputs, cards, badges)
- **Accessibility**: Ensure proper focus states, keyboard navigation, and screen reader support

## Capabilities

### New Capabilities

- **design-system**: Establish a comprehensive design system including typography scale, color palette, spacing system, and component specifications
- **icon-library**: Integrate and standardize on a consistent icon library (Lucide React)
- **theme-system**: Create a proper theme configuration for light/dark modes with CSS custom properties
- **ui-components**: Build reusable UI component library (Button, Input, Card, Badge, etc.)

### Modified Capabilities

- None (this is purely a UI/UX improvement; no functional requirements are changing)

## Impact

### Affected Code

- **src/App.tsx**: Main layout and navigation structure
- **src/App.css**: Global styles and CSS variables
- **tailwind.config.js**: Theme configuration and custom design tokens
- **src/components/*.tsx**: All components (TextEncryptor, KeyGenerator, BatchEncryptor, PasswordGenerator, KeySelector)

### New Dependencies

- `lucide-react` or `@heroicons/react` (icon library)
- Potential font package or use of Google Fonts CDN

### Files to Create

- `src/components/ui/`: New directory for reusable UI components
- `src/styles/`: New directory for organized style files
- `src/lib/theme.ts`: Theme utilities and constants

### Breaking Changes

None - this is purely visual; all functionality remains intact
