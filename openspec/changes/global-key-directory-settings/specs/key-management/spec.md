## ADDED Requirements

### Requirement: Functional directory selection
The key management UI SHALL allow users to select and change the key save directory.

#### Scenario: Open directory picker
- **WHEN** user clicks the directory selection button
- **THEN** the system directory picker dialog SHALL open
- **AND** user SHALL be able to navigate and select a directory

#### Scenario: Confirm directory selection
- **WHEN** user confirms a directory selection
- **THEN** the selected directory path SHALL be saved as the global key directory
- **AND** a success message SHALL be displayed
- **AND** the UI SHALL update to show the new directory path

### Requirement: Global key directory usage
All key operations SHALL use the globally configured key directory.

#### Scenario: Generate key pair
- **WHEN** user generates a new RSA key pair
- **THEN** the keys SHALL be saved to the global key directory
- **AND** if no custom directory is set, keys SHALL be saved to `~/.tools-encryption/keys`

#### Scenario: List available keys
- **WHEN** loading the list of available keys
- **THEN** keys SHALL be loaded from the global key directory
- **AND** the key selector SHALL only show keys from that location

### Requirement: Directory selection persistence
The selected key directory SHALL persist across application sessions.

#### Scenario: Persist directory preference
- **WHEN** user changes the key directory
- **THEN** the preference SHALL be saved to persistent storage
- **AND** the preference SHALL remain after application restart

#### Scenario: Load directory preference on startup
- **WHEN** application starts
- **THEN** the saved key directory preference SHALL be loaded
- **AND** all key operations SHALL use the loaded directory

### Requirement: Cancel directory selection
User SHALL be able to cancel directory selection without making changes.

#### Scenario: Cancel directory picker
- **WHEN** user cancels the directory picker dialog
- **THEN** no changes SHALL be made to the key directory setting
- **AND** the UI SHALL continue showing the current directory
