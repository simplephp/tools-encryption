## ADDED Requirements

### Requirement: Copy all button with status feedback
The batch processing SHALL provide clear visual feedback for copy all operations.

#### Scenario: Copy all success
- **WHEN** user clicks "全部复制" button
- **THEN** system SHALL copy all successful batch results to clipboard
- **AND** button text SHALL change to "已复制"
- **AND** button SHALL show success state visually

#### Scenario: Copy all failure
- **WHEN** copy operation fails
- **THEN** system SHALL keep button text unchanged
- **AND** system SHALL display error state

## Implementation Notes

- Button text changes based on copy status
- Success: "已复制" (disabled state)
- Default: "全部复制" (enabled state)
- Error: "复制失败" (error state)
