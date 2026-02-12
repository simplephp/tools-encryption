## Why

当前批量处理功能存在以下限制：
1. **输入方式单一** - 只支持按行输入（文本框），不支持多种方式（如 CSV 导入、文件拖放）
2. **复制功能繁琐** - 每条复制需要单独点击"复制"按钮，用户操作不够高效
3. **缺少批量导出** - 没有将所有处理结果导出为 CSV 文件的功能
4. **格式限制** - 输出只能是明文/密文，不能自由选择格式

## What Changes

- **多种输入方式支持** - 添加文本框输入（支持粘贴多行文本）、CSV 文件导入、文件拖放
- **一键批量复制** - 添加"全部复制"按钮，一键复制所有处理结果
- **批量导出 CSV** - 将所有处理结果导出为 CSV 文件供后续使用
- **格式选项** - 支持明文输出、Base64、十六进制等多种输出格式
- **复制状态反馈** - 每条结果显示复制成功/失败状态
- **进度显示** - 显示批量处理进度（当前/总数）

## Capabilities

### New Capabilities

- **batch-input-methods**: Multiple input methods for batch processing (text paste, CSV import, file drag-drop)
- **batch-export**: Export batch results to CSV file
- **batch-copy**: One-click copy all results

### Modified Capabilities

- **batch-encrypt**: Enhance to support new input methods and export functionality

## Impact

### Affected Code

- `src/components/Batch-encrypt/BatchEncryptor.tsx` - Major refactor for multiple input methods
- `src/lib/tauri.ts` - Add batch export command

### Files to Create

- `src/components/batch-input/TextsArea.tsx` - Component for text input area
- `src/components/batch-input/CsvImporter.tsx` - CSV import component
- `src/components/batch-input/FileDropZone.tsx` - File drag-drop zone

### New Dependencies

- None (uses existing Tauri APIs and file system)

### Breaking Changes

None - this is a pure enhancement of existing batch functionality
