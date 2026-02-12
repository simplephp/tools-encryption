## Why

当前批量处理功能存在以下问题：

1. **加密方式单一** - 只支持 RSA 加密，不支持 AES-256、简单加密、混合加密等常用加密方式
2. **页面过长** - 需要大量滚动才能看到所有内容，用户体验不佳
3. **操作复杂** - 输入方式选择、输出格式选择分散在不同区域，操作流程不够直观
4. **输入/输出格式混乱** - 各种格式选项堆砌在一起，没有清晰的逻辑组织

## What Changes

- **多加密方式支持** - 批量处理支持 AES-256、Simple、RSA、Hybrid 四种加密方式
- **紧凑 UI 设计** - 重新设计布局，减少页面高度，提升信息密度
- **简化操作流程** - 将相关操作分组，提供更直观的交互体验
- **格式选项优化** - 清晰组织输入/输出格式选项，使用下拉选择或标签页

## Capabilities

### New Capabilities

- **batch-encrypt-modes**: Support multiple encryption modes (AES, Simple, RSA, Hybrid) in batch processing
- **batch-compact-ui**: Redesigned compact UI for batch processing
- **batch-format-options**: Organized format options with better UX

### Modified Capabilities

- **batch-encrypt**: Enhanced with multiple encryption modes and improved UI

## Impact

### Affected Code

- `src/components/BatchEncryptor.tsx` - 完全重构以支持新的 UI 设计和加密方式
- `src/lib/tauri.ts` - 需要添加其他加密方式的批量处理命令

### Files to Create

- `src/components/batch-input/CompactInputSelector.tsx` - 紧凑的输入方式选择器
- `src/components/batch-encrypt/EncryptionModeSelector.tsx` - 加密方式选择器

### New Dependencies

- None

### Breaking Changes

None - this is a UI/UX enhancement that maintains backward compatibility
