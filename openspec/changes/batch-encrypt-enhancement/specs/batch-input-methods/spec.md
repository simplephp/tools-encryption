## ADDED Requirements

### Requirement: Text paste input
The batch processing feature SHALL support pasting text content into the batch processing text input area.

#### Scenario: Paste single-line text
- **WHEN** user pastes text into text input area
- **THEN** system SHALL split content by newlines into individual batch items
- **AND** each item SHALL preserve original line breaks within the batch item

#### Scenario: Paste multi-line text
- **WHEN** user pastes multi-line text
- **THEN** system SHALL split content by newlines and create individual batch items for each line

### Requirement: CSV file import
The batch processing feature SHALL allow importing CSV files to add to batch list.

#### Scenario: Parse CSV file
- **WHEN** user selects a CSV file to import
- **THEN** system SHALL parse CSV file using CSV parser
- **AND** system SHALL validate all rows before adding to batch list
- **AND** system SHALL display error for invalid files

### Requirement: File drag-drop zone
The batch processing feature SHALL provide a drag-drop zone for file imports.

#### Scenario: Drag files onto zone
- **WHEN** user drags and drops files onto drag-drop zone
- **THEN** system SHALL display visual feedback (files in queue)
- **AND** system SHALL process all files in order

#### Scenario: Drop zone processing
- **WHEN** user drops files in drop zone
- **THEN** system SHALL remove drop zone and process all files
- **AND** processed files SHALL be added to batch list

## MODIFIED Requirements

### Requirement: One-click copy all
The batch processing feature SHALL provide "全部复制" (Copy All) button to copy all batch results at once.

#### Scenario: Copy all results
- **WHEN** user clicks "全部复制" button
- **THEN** system SHALL copy all batch results to clipboard
- **AND** visual feedback SHALL indicate status for each result

**Reason:** Current implementation requires individual clicks for each result. One-click copy significantly improves user experience for batch operations.

## REMOVED Requirements

### Requirement: Export to CSV
The batch processing SHALL provide export functionality for batch results.

#### Scenario: Export selected format
- **WHEN** user selects output format (plaintext/Base64/hex)
- **THEN** all batch results SHALL be formatted in selected format

## Implementation Notes

- Input parsing must handle various line endings (CRLF, LF)
- CSV export should use proper escaping for special characters
- File processing should be efficient for large datasets
- Drag-drop zone should provide clear visual feedback
- Progress updates should use request animation for better UX
