## ADDED Requirements

### Requirement: CSV file export
The batch processing feature SHALL allow exporting all batch results to a CSV file.

#### Scenario: Export batch results
- **WHEN** user clicks "导出 CSV" button
- **THEN** system SHALL generate CSV file with all batch results
- **AND** CSV file SHALL be downloaded to user's machine
- **AND** each row SHALL contain: input, operation, result, output format, timestamp

#### Scenario: Configure output format
- **WHEN** user selects output format option
- **THEN** batch processing SHALL use that format for all exports

### Requirement: Configurable output formats
The batch processing feature SHALL allow users to choose between multiple output formats.

#### Scenario: Export to CSV format
- **WHEN** user selects "CSV" format from format options
- **THEN** batch processing SHALL export results in CSV format

## MODIFIED Requirements

### Requirement: Multiple input methods
The batch processing SHALL support text paste in addition to single-line input.

#### Scenario: Text paste
- **WHEN** user pastes text into text input area
- **THEN** system SHALL parse pasted content by newlines and add each as batch items

#### Scenario: CSV file import
- **WHEN** user selects a CSV file to import
- **THEN** system SHALL parse CSV file and add all rows to batch list

#### Scenario: File drag-drop
- **WHEN** user drags and drops files onto batch input area
- **THEN** system SHALL process each file and add to batch list

#### Scenario: File drag-drop zone
- **WHEN** user drags and drops files onto drag-drop zone
- **THEN** system SHALL display visual feedback and process files in order

### Requirement: One-click copy all
The batch processing SHALL provide "全部复制" (Copy All) button.

#### Scenario: Copy individual result
- **WHEN** user clicks "复制" (Copy) button on an individual result
- **THEN** that result SHALL be copied to clipboard
- **AND** visual feedback SHALL show copy status

### Requirement: Copy status display
The batch processing SHALL display copy status (success/failure) for each result after copy operation.

### Requirement: Progress indicator
The batch processing SHALL display progress during batch operations.

### Requirement: Format options
The batch processing SHALL provide options to configure output format (plaintext, Base64, hex).

## REMOVED Requirements

### Requirement: Legacy batch encryption support
The batch processing SHALL maintain support for existing encryption types (AES, Simple, RSA, Hybrid).

**Reason:** Users may have existing workflows or saved data using current formats.

### Requirement: BatchEncryptor UI maintenance
The batch processing enhancement SHALL maintain and update the BatchEncryptor component without breaking existing functionality.

### Requirement: TextEncryptor input integration
The batch processing SHALL be integrated with TextEncryptor component for "加密" → "批量处理" workflow transition.

### Requirement: KeyGenerator directory support
The batch processing SHALL respect the global key directory setting configured in global-settings-page change.

### Requirement: PasswordGenerator directory support
The batch processing SHALL respect the global password directory setting configured in global-settings-page change.

## Implementation Notes

- Text area input component should support multiple input methods
- Consider using a dedicated batch processing library/module
- CSV export should handle special characters and large datasets
- File drop zone needs clear visual feedback
- Progress could use a simple counter or percentage-based indicator
- Copy status should use a small badge or icon per result