## ADDED Requirements

### Requirement: AES-256 batch encryption
The batch processing feature SHALL support AES-256 encryption mode.

#### Scenario: Select AES-256 mode
- **WHEN** user selects AES-256 encryption mode
- **THEN** system SHALL enable batch processing with AES-256
- **AND** system SHALL require key selection from AES key directory

#### Scenario: Process batch with AES-256
- **WHEN** user processes batch items in AES-256 mode
- **THEN** each item SHALL be encrypted using AES-256-GCM algorithm
- **AND** output SHALL be Base64 encoded by default

### Requirement: Simple encryption batch support
The batch processing feature SHALL support Simple encryption mode.

#### Scenario: Select Simple mode
- **WHEN** user selects Simple encryption mode
- **THEN** system SHALL enable batch processing with Simple encryption
- **AND** system SHALL NOT require key selection

#### Scenario: Process batch with Simple
- **WHEN** user processes batch items in Simple mode
- **THEN** each item SHALL be encrypted using simple XOR-based algorithm
- **AND** user may optionally provide a custom key

### Requirement: RSA batch encryption
The batch processing feature SHALL support RSA encryption mode (existing functionality).

#### Scenario: Select RSA mode
- **WHEN** user selects RSA encryption mode
- **THEN** system SHALL enable batch processing with RSA
- **AND** system SHALL require key selection from RSA key directory

### Requirement: Hybrid batch encryption
The batch processing feature SHALL support Hybrid encryption mode.

#### Scenario: Select Hybrid mode
- **WHEN** user selects Hybrid encryption mode
- **THEN** system SHALL enable batch processing with Hybrid encryption
- **AND** system SHALL require key selection from RSA key directory

#### Scenario: Process batch with Hybrid
- **WHEN** user processes batch items in Hybrid mode
- **THEN** each item SHALL be encrypted using hybrid RSA-AES algorithm
- **AND** output SHALL contain both encrypted key and encrypted data

## MODIFIED Requirements

### Requirement: Encryption mode selector
The batch processing feature SHALL provide encryption mode selector.

#### Scenario: Switch encryption mode
- **WHEN** user selects different encryption mode
- **THEN** system SHALL update UI to show relevant options for that mode
- **AND** previously selected key SHALL be cleared if incompatible with new mode

## Implementation Notes

- Each encryption mode should use the same backend logic as single-item encryption
- Key selection UI should adapt based on selected mode (RSA/Hybrid need RSA keys, AES needs AES keys)
- Simple mode doesn't require key selection
- Mode switching should preserve batch items if possible
