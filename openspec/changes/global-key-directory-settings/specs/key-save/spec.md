## ADDED Requirements

### Requirement: Save encryption keys from text encryption
The text encryption feature SHALL allow users to save generated encryption keys to the global key directory.

#### Scenario: Save AES encryption key
- **WHEN** user encrypts text using AES encryption
- **THEN** a "Save Key" option SHALL be available
- **AND** clicking it SHALL prompt for a key name
- **AND** upon confirmation, the key SHALL be saved to the global key directory

#### Scenario: Save simple encryption key
- **WHEN** user encrypts text using simple encryption
- **THEN** a "Save Key" option SHALL be available
- **AND** clicking it SHALL prompt for a key name
- **AND** upon confirmation, the key SHALL be saved to the global key directory

### Requirement: Key naming and storage
Saved keys SHALL follow the same naming and storage conventions as generated keys.

#### Scenario: Key file naming
- **WHEN** user saves an encryption key
- **THEN** the key SHALL be saved with the provided name
- **AND** a timestamp SHALL be appended to the filename
- **AND** the file SHALL be saved in the global key directory

#### Scenario: Key format
- **WHEN** saving an encryption key
- **THEN** the key SHALL be saved in the same format as generated keys
- **AND** it SHALL be compatible with the key selector for decryption

### Requirement: Save confirmation
The application SHALL provide feedback when a key is successfully saved.

#### Scenario: Successful key save
- **WHEN** a key is successfully saved
- **THEN** a success message SHALL be displayed
- **AND** the saved key SHALL appear in the key selector
