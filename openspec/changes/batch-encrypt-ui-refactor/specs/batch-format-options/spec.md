## ADDED Requirements

### Requirement: Output format toolbar
The batch processing UI SHALL provide output format selector in action toolbar.

#### Scenario: Change output format
- **WHEN** user selects different output format from toolbar
- **THEN** all subsequent copy/export operations SHALL use new format
- **AND** existing batch results SHALL NOT be reformatted

### Requirement: Format indicator on results
The batch processing UI SHALL show current output format on each result.

#### Scenario: View result with format
- **WHEN** user views batch processing results
- **THEN** each result SHALL show small badge indicating output format
- **AND** badge color SHALL differ by format type

## MODIFIED Requirements

### Requirement: Output format selection
The output format selection SHALL be integrated into action toolbar instead of separate card.

#### Scenario: Select format before processing
- **WHEN** user selects output format before processing
- **THEN** selected format SHALL apply when processing completes
- **AND** format selection SHALL persist during session

#### Scenario: Select format after processing
- **WHEN** user changes output format after processing
- **THEN** format SHALL apply to copy and export operations
- **AND** displayed results SHALL remain in original format

## Implementation Notes

- Format selector should be a compact dropdown (select element)
- Format badges: plaintext (gray), base64 (blue), hex (purple)
- Format should default to plaintext
- Format selection should be remembered across mode switches
