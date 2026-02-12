## ADDED Requirements

### Requirement: CSS custom properties
The application SHALL use CSS custom properties (variables) for all theme values to enable runtime theme switching.

#### Scenario: CSS variable naming
- **WHEN** defining theme variables
- **THEN** naming pattern is `--{mode}-{category}-{name}` (e.g., `--light-color-primary-500`)

### Requirement: Light theme definition
The application SHALL provide a complete light theme with proper contrast ratios meeting WCAG AA standards.

#### Scenario: Light theme colors
- **WHEN** light theme is active
- **THEN** background is `#f8fafc` (slate-50), surface is `#ffffff`, text primary is `#0f172a` (slate-900), text secondary is `#64748b` (slate-500)

### Requirement: Dark theme definition
The application SHALL provide a complete dark theme with proper contrast ratios meeting WCAG AA standards.

#### Scenario: Dark theme colors
- **WHEN** dark theme is active
- **THEN** background is `#0f172a` (slate-900), surface is `#1e293b` (slate-800), text primary is `#f1f5f9` (slate-100), text secondary is `#94a3b8` (slate-400)

### Requirement: Theme persistence
The application SHALL persist the user's theme preference and automatically apply it on application launch.

#### Scenario: Saving theme preference
- **WHEN** user switches themes
- **THEN** preference is saved and persists across sessions

### Requirement: System theme detection
The application SHALL detect and respect the system's color scheme preference (prefers-color-scheme) by default.

#### Scenario: Initial theme detection
- **WHEN** application launches for the first time
- **THEN** theme matches system preference (light/dark mode)
