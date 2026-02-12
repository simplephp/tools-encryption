## ADDED Requirements

### Requirement: Type scale system
The application SHALL use a consistent type scale based on a 12px base with major third (1.250) ratio for all text elements.

#### Scenario: Type scale values
- **WHEN** designers reference type scale
- **THEN** available sizes are: 12px (xs), 14px (sm), 16px (base), 20px (lg), 24px (xl), 30px (2xl), 36px (3xl)

### Requirement: Font family for Chinese support
The application SHALL use a font stack that prioritizes Chinese font rendering while maintaining readability for Latin characters.

#### Scenario: Font loading priority
- **WHEN** application renders text
- **THEN** font stack is: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", "Inter", system-ui, sans-serif

### Requirement: Spacing scale
The application SHALL use a consistent spacing scale based on 4px base unit for all margins, paddings, and gaps.

#### Scenario: Spacing scale values
- **WHEN** designers reference spacing scale
- **THEN** available values are: 0, 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px, 80px, 96px

### Requirement: Border radius scale
The application SHALL use a consistent border radius scale for all rounded elements.

#### Scenario: Border radius values
- **WHEN** applying border radius
- **THEN** available values are: 0 (none), 4px (sm), 8px (base), 12px (lg), 16px (xl), 9999px (full)

### Requirement: Shadow scale
The application SHALL use a consistent elevation shadow scale to indicate depth and hierarchy.

#### Scenario: Shadow scale values
- **WHEN** applying elevation shadows
- **THEN** available elevations are: none, sm (subtle), md (card), lg (dropdown), xl (modal)

### Requirement: Color semantic system
The application SHALL use semantic color tokens that map to functional purposes rather than raw color values.

#### Scenario: Semantic color mapping
- **WHEN** designers use semantic colors
- **THEN** colors are organized as: primary (blue), success (emerald), warning (amber), error (red), neutral (slate)
