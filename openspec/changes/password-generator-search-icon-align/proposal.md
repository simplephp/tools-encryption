## Why

密码生成器页面的搜索框中，搜索图标未在输入框内垂直居中对齐，影响 UI 美观性和用户体验。

## What Changes

- 修复搜索图标在输入框内的垂直居中对齐问题
- 确保图标与输入框文字在同一基线上

## Capabilities

### New Capabilities
- `search-icon-align`: 搜索图标在输入框内正确垂直居中对齐

### Modified Capabilities
- None

## Impact

- 影响文件: `src/components/PasswordGenerator.tsx`
- 仅涉及 CSS 样式调整，不影响功能逻辑
