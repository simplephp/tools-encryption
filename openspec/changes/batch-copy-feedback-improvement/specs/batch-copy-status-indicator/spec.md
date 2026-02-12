## ADDED Requirements

### Requirement: Enhanced copy status indicator
The batch processing SHALL provide clear visual feedback for copy operations.

#### Scenario: Copy individual result success
- **WHEN** user clicks "复制" button on a batch result
- **THEN** system SHALL display a prominent checkmark icon next to the result
- **AND** the checkmark SHALL be displayed for 2-3 seconds
- **AND** the checkmark SHALL be sized 16px or larger

#### Scenario: Copy individual result failure
- **WHEN** user clicks "复制" button and copy fails
- **THEN** system SHALL display an X icon indicating failure
- **AND** the X icon SHALL be displayed for 2-3 seconds

#### Scenario: Copy all results success
- **WHEN** user clicks "全部复制" button and all results are copied
- **THEN** system SHALL change button text to "已复制"
- **AND** button SHALL be disabled during success state
- **AND** success state SHALL be displayed for 2 seconds

## Implementation Notes

- Use CheckCircle icon with success color for copy success
- Use XCircle icon with error color for copy failure
- Position icons at the end of result text, not hidden at the end
- Display status for minimum 2 seconds before fading out
- Button state change: disabled during success, revert after 2 seconds
