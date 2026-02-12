## ADDED Requirements

### Requirement: Direct plaintext/ciphertext export
The batch processing feature SHALL export batch results directly without format conversion.

#### Scenario: Export batch results
- **WHEN** user clicks "导出CSV" button
- **THEN** system SHALL generate CSV file with all batch results
- **AND** each row SHALL contain: input, operation, result (plaintext/ciphertext)
- **AND** no Base64 or hex conversion required

#### Scenario: Copy batch results
- **WHEN** user clicks "全部复制" button
- **THEN** system SHALL copy all batch results as-is
- **AND** results SHALL be in their original encrypted/decrypted form

## MODIFIED Requirements

### Requirement: Copy status display (MODIFIED)
The batch processing SHALL display copy status (success/failure) for each result after copy operation.

#### Scenario: Copy individual result
- **WHEN** user clicks "复制" button on an individual result
- **THEN** that result SHALL be copied to clipboard
- **AND** visual feedback SHALL show copy status

**Reason:** Keep copy status feature but simplify by removing format conversion.

### Requirement: Output format options (REMOVED)
The batch processing SHALL NOT provide Base64 or hex output format options.

**Reason:** Simplify output to direct plaintext/ciphertext only.

## Implementation Notes

- Export CSV should contain original result format (no conversion)
- Remove Base64 and hex output format selector from UI
- Copy all functionality should copy results in their current state
- All export operations should work with plaintext/ciphertext directly
