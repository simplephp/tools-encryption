## ADDED Requirements

### Requirement: Global key directory configuration
The application SHALL allow users to configure a global key directory that is used across all encryption operations.

#### Scenario: Set global key directory
- **WHEN** user selects a new directory via the settings UI
- **THEN** the selected directory path SHALL be saved as the global preference
- **AND** the preference SHALL persist across application restarts

#### Scenario: Default key directory
- **WHEN** no custom directory has been configured
- **THEN** the application SHALL use `~/.tools-encryption/keys` as the default key directory

### Requirement: Global settings persistence
The application SHALL persist user preferences using Tauri's preference store.

#### Scenario: Save preference
- **WHEN** user changes a global setting
- **THEN** the setting SHALL be saved to the Tauri preference store
- **AND** a success confirmation SHALL be displayed to the user

#### Scenario: Load preference
- **WHEN** application starts
- **THEN** all saved preferences SHALL be loaded from the Tauri preference store
- **AND** the UI SHALL reflect the current preference values

### Requirement: Settings UI feedback
The application SHALL provide clear visual feedback when settings are changed.

#### Scenario: Successful directory change
- **WHEN** user successfully changes the key directory
- **THEN** a success message SHALL be displayed
- **AND** the new directory path SHALL be shown in the UI

#### Scenario: Directory change failure
- **WHEN** directory selection fails or is invalid
- **THEN** an error message SHALL be displayed
- **AND** the setting SHALL remain unchanged
