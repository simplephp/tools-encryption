## Why

当前批量处理功能存在以下问题需要简化：

1. **输入方式复杂** - 文本粘贴、CSV导入、文件拖放三种方式过于复杂，用户主要使用文本输入和CSV导入
2. **输出格式冗余** - Base64和十六进制输出格式在批量处理场景中很少使用，转换后导出还需要再次转换，不够直观
3. **文件拖放不实用** - 大多数用户不需要通过拖放文件来添加批量内容

## What Changes

简化批量处理的输入输出功能：
- **移除文件拖放方式** - 只保留文本输入和CSV导入
- **移除Base64和十六进制输出** - 只保留明文/密文直接输出
- **优化CSV导出格式** - 导出只包含原文、操作类型、结果（明文/密文）

## Capabilities

### New Capabilities

- **batch-simplified-input**: Simplified batch input with text paste and CSV import only
- **batch-simplified-output**: Direct plaintext/ciphertext output without base64/hex conversion

### Modified Capabilities

- **batch-encrypt**: Simplify batch processing input and output

## Impact

### Affected Code

- `src/components/BatchEncryptor.tsx` - 简化UI，移除不需要的输入方式和输出格式
- `src/components/batch-input/CompactInputArea.tsx` - 移除拖放标签页，只保留文本和CSV

### Files to Delete

- `src/components/batch-input/FileDropZone.tsx` - 不再需要文件拖放组件
- `src/components/batch-input/CompactInputArea.tsx` - 替换为简化版

### Breaking Changes

- UI布局更紧凑，操作更直观
- 移除文件拖放功能
- 移除Base64和十六进制输出转换

## Implementation Notes

- 保持多加密方式支持（AES、Simple、RSA、Hybrid）
- 简化UI以减少用户困惑
- 导出格式更实用：直接导出明文或密文，无需额外转换
