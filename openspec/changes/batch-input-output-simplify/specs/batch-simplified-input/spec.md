## ADDED Requirements

### Requirement: Text-only input
The batch processing feature SHALL support text paste input only.

#### Scenario: Paste multi-line text
- **WHEN** user pastes text into text input area
- **THEN** system SHALL split content by newlines into individual batch items
- **AND** each item SHALL preserve original line breaks within the batch item

### Requirement: CSV import only
The batch processing feature SHALL allow importing CSV files to add to batch list.

#### Scenario: Parse CSV file
- **WHEN** user selects a CSV file to import
- **THEN** system SHALL parse CSV file using CSV parser
- **AND** system SHALL validate all rows before adding to batch list
- **AND** system SHALL display error for invalid files

## REMOVED Requirements

### Requirement: File drag-drop zone (DEPRECATED)
The batch processing feature SHALL provide a drag-drop zone for file imports.

**Reason:** File drag-drop is not commonly used. Users prefer text paste and CSV import.

#### Scenario: Drag files onto zone
- **REMOVED** - Users should use text paste or CSV import instead

## Implementation Notes

- Text input area should support direct paste from clipboard
- CSV import should handle first column as input text
- Remove file drop zone UI to simplify interface
