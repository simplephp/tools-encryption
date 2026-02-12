## ADDED Requirements

### Requirement: Icon library standardization
The application SHALL use Lucide React as the single source of truth for all UI icons.

#### Scenario: Icon import
- **WHEN** developers need to add icons
- **THEN** icons are imported from `lucide-react` package

### Requirement: Icon size consistency
All icons SHALL use predefined size tokens from the design system rather than arbitrary pixel values.

#### Scenario: Icon size options
- **WHEN** setting icon size
- **THEN** available sizes are: 14px (xs), 16px (sm), 20px (base), 24px (lg), 28px (xl)

### Requirement: Icon stroke width
All icons SHALL use a consistent stroke width of 2px for visual consistency.

#### Scenario: Icon stroke default
- **WHEN** rendering icons
- **THEN** default strokeWidth is 2

### Requirement: Icon naming convention
Icons SHALL be named to match their functional purpose, following the existing Lucide naming.

#### Scenario: Icon name mapping
- **WHEN** selecting icons for features
- **THEN** icons map as:
  - Lock icon → `Lock`
  - Key icon → `Key`
  - Shield icon → `Shield`
  - Layers icon → `Layers`
  - File icon → `File`
  - Folder icon → `Folder`
  - Copy icon → `Copy`
  - Save icon → `Save`
  - Download icon → `Download`
  - Trash icon → `Trash`

### Requirement: Icon component wrapper
The application SHALL provide a wrapper component that handles size and color props consistently.

#### Scenario: Using icon wrapper
- **WHEN** developers add icons to UI
- **THEN** they use `<Icon name="Lock" size="lg" color="primary" />` pattern
