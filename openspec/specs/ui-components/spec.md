## ADDED Requirements

### Requirement: Button component variants
The Button component SHALL support primary, secondary, ghost, and danger variants with consistent styling.

#### Scenario: Button variants
- **WHEN** rendering different button types
- **THEN** primary uses gradient (blue to indigo), secondary uses slate background, ghost has transparent background, danger uses red gradient

### Requirement: Input component states
The Input component SHALL support default, focus, error, and disabled states with clear visual feedback.

#### Scenario: Input error state
- **WHEN** input has validation error
- **THEN** border becomes red (red-500), error message displays below input

### Requirement: Card component elevation
The Card component SHALL use consistent shadows and borders to create visual hierarchy.

#### Scenario: Card visual treatment
- **WHEN** rendering cards
- **THEN** cards have white/dark surface, 8px border radius, subtle shadow (shadow-sm), and 1px border

### Requirement: Badge component sizes
The Badge component SHALL support sm and xs sizes with pill-shaped appearance for labels and counts.

#### Scenario: Badge sizing
- **WHEN** displaying badges
- **THEN** sm has 8px vertical padding, xs has 4px padding with full border radius

### Requirement: Sidebar navigation
The Sidebar component SHALL provide consistent navigation with active state indication and proper hover effects.

#### Scenario: Sidebar active state
- **WHEN** navigation item is active
- **THEN** background shows primary gradient, text becomes white, icon matches text color

### Requirement: Modal component overlay
The Modal component SHALL display with a semi-transparent backdrop and centered content.

#### Scenario: Modal appearance
- **WHEN** modal is triggered
- **THEN** backdrop is 50% opacity black, content is centered with 24px border radius

### Requirement: Tooltip positioning
The Tooltip component SHALL position itself relative to the target element without causing overflow issues.

#### Scenario: Tooltip positioning
- **WHEN** tooltip is triggered
- **THEN** it positions above/below target with 8px offset and arrow indicator
