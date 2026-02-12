## Context

Current batch processing (BatchEncryptor component) has limitations:
1. Only supports single-line text input via textarea
2. Copy functionality requires individual "复制" button click for each result
3. No CSV export capability
4. Limited output format (plaintext/Base64 only)
5. No multiple input methods (CSV import, drag-drop, etc.)

Users need a more efficient batch processing experience with:
- Support multiple input methods (paste, CSV import, drag-drop)
- Quick one-click copy for all results
- Export all results to CSV for external use
- Configurable output formats (plaintext, Base64, hex)

## Goals / Non-Goals

**Goals:**
- Multi-method input support for batch processing
- One-click copy all batch results
- Export all results to CSV file
- Display individual copy status per result
- Visual feedback for all operations

**Non-Goals:**
- Not redesigning existing BatchEncryptor completely (keep current card-based UI)
- Not changing core encryption/decryption logic
- Maintain backward compatibility

## Decisions

### 1. Multiple Input Methods

**Choice:** Add text input area below batch processing textarea

**Rationale:**
- Allows pasting multiple lines of text at once (from clipboard, file, etc.)
- Each line becomes a separate batch item
- More intuitive than managing single large text block

### 2. One-Click Copy All

**Choice:** Add "全部复制" (Copy All) button

**Rationale:**
- Currently users need  click each result individually
- One-click button improves efficiency significantly
- Individual copy buttons remain for granular control

### 3. CSV Export

**Choice:** Add export to CSV functionality

**Rationale:**
- Users may want to save batch results for external use
- CSV is universally compatible format
- Allows data portability between applications

### 4. Copy Status Display

**Choice:** Show copy success/failure status per result

**Rationale:**
- Current implementation doesn't show which results were copied
- Users need visual feedback for all operations
- Color-coded badges or icons show status clearly

### 5. Output Format Options

**Choice:** Add configurable output format selector

**Rationale:**
- Some use cases may need different formats (hex for binary data)
- Flexibility improves tool utility
- Default to plaintext is safest, maintain as default

### 6. Progress Indicator

**Choice:** Show batch processing progress

**Rationale:**
- For large batch operations, users need to know progress
- Current implementation has no progress indication
- Counter or progress bar helps manage expectations

## Risks / Trade-offs

### Risk: UI Complexity

**Risk:** Adding more UI elements may clutter interface

**Mitigation:**
- Use collapsible sections for advanced features (input method selector, export options)
- Keep main batch processing (textarea, result list) always visible
- Use clear visual hierarchy with proper spacing

### Risk: Performance with Large Batches

**Risk:** Processing hundreds of items could be slow

**Mitigation:**
- Implement pagination or virtual scrolling for results list
- Use efficient rendering (memo, React.memo)
- Test performance with realistic data volumes

### Risk: File Drop Complexity

**Risk:** File drop zones need careful state management

**Mitigation:**
- Use clear visual indicators for drop zone state
- Parse files asynchronously to avoid UI blocking
- Validate file types before processing
- Limit file size to prevent memory issues

## Migration Plan

### Phase 1: Backend Enhancement
1. Add batch export command to Rust backend
2. Add output format configuration command

### Phase 2: Frontend Refactor
1. Create BatchProcessor utility component
2. Refactor BatchEncryptor to use new utilities
3. Add BatchInputArea component
4. Add CopyStatus utility
5. Add Export functionality
6. Add ProgressIndicator

### Phase 3: Integration
1. Update App.tsx to use new components
2. Test all input methods
3. Verify export functionality
4. Test one-click copy

### Phase 4: Documentation
1. Update README with new features
2. Document CSV export format

### Rollback Strategy

- Keep existing BatchEncryptor working as fallback
- Feature flags to enable new functionality incrementally
- If critical issues found, can disable via feature flags

## Open Questions

None - design is straightforward based on clear user requirements
