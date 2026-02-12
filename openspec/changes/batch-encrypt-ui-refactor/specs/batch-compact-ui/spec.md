## ADDED Requirements

### Requirement: Compact input area
The batch processing UI SHALL use a compact tab-based input area.

#### Scenario: Tab-based input selection
- **WHEN** user views batch processing page
- **THEN** system SHALL show input method tabs (文本/CSV/拖放) in a single row
- **AND** tabs SHALL be horizontally aligned

#### Scenario: Switch input method
- **WHEN** user clicks on a different input method tab
- **THEN** system SHALL switch to that input method
- **AND** tab SHALL be visually highlighted

### Requirement: Compact encryption mode selection
The batch processing UI SHALL combine encryption mode and key selection in one row.

#### Scenario: Encryption mode and key in one row
- **WHEN** user views batch processing page
- **THEN** encryption mode dropdown and key selector SHALL be on same line
- **AND** total height SHALL not exceed 60px for this section

### Requirement: Compact output format selection
The batch processing UI SHALL place output format selector in toolbar.

#### Scenario: Output format in toolbar
- **WHEN** user has processed batch items
- **THEN** output format selector SHALL appear in action toolbar
- **AND** format SHALL apply to all output operations (copy, export)

### Requirement: Reduced page height
The batch processing UI SHALL fit within viewport without excessive scrolling.

#### Scenario: View without scrolling
- **WHEN** user views batch processing page with no items
- **THEN** entire control area SHALL be visible without scrolling
- **AND** total content height SHALL not exceed 90vh on standard displays

## MODIFIED Requirements

### Requirement: Input method cards (DEPRECATED)
The individual input method cards SHALL be replaced by tab-based interface.

**Reason:** Cards take too much vertical space. Tabs are more compact.

### Requirement: Output format card (DEPRECATED)
The output format selection card SHALL be integrated into action toolbar.

**Reason:** Reduces vertical space and makes format selection contextual to actions.

## Implementation Notes

- Use Tailwind's grid and flex utilities for compact layouts
- Consider using select dropdown instead of button groups for format selection
- Minimize padding/margins between sections
- Use collapsible sections for advanced options
