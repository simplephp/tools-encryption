## Why

当前批量处理功能的复制反馈不够清晰：
1. **复制状态不明显** - 用户点击复制后，很难分辨是哪条已被复制
2. **"全部复制"状态缺失** - 一键复制后没有明确的视觉反馈显示所有项目都已复制
3. **状态消失太快** - 复制成功/失败的状态显示时间太短，用户可能没注意到

## What Changes

改进批量处理功能的复制反馈显示：
- 为每条结果添加明显的复制状态指示器
- 优化"全部复制"按钮的视觉反馈
- 延长状态显示时间，让用户能清楚看到复制结果

## Capabilities

### New Capabilities

- **batch-copy-status-indicator**: Clear copy status indicators for each batch result
- **copy-all-visual-feedback**: Enhanced visual feedback for "全部复制" button

### Modified Capabilities

- **batch-encrypt**: Improve copy feedback in batch processing

## Impact

### Affected Code

- `src/components/BatchEncryptor.tsx` - 改进复制状态显示逻辑

### Files to Modify

None (修改现有文件)

### Breaking Changes

- 复制状态反馈更加明显和持久

## Implementation Notes

- 使用更明显的图标和颜色标识
- 状态显示时间延长到2-3秒
- "全部复制"按钮在复制成功后显示更改状态
