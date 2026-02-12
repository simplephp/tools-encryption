## Context

当前密码生成器页面的搜索框（第 222-238 行）中，搜索图标使用 `absolute left-3 top-1/2 -translate-y-1/2` 进行定位。由于图标自身的内部尺寸和边距，可能导致视觉上不完全垂直居中。

## Goals / Non-Goals

**Goals:**
- 修复搜索图标在输入框内的垂直居中对齐
- 确保 UI 一致性和美观性

**Non-Goals:**
- 不改变搜索功能逻辑
- 不影响其他输入框组件

## Decisions

### 1. 使用 flexbox 实现完美居中

**Choice:** 将搜索图标包装在 flex 容器中，使用 `flex items-center` 实现垂直居中

**Rationale:**
- flexbox 的 `items-center` 提供更可靠的垂直居中
- 不依赖手动计算的偏移量
- 更容易维护和调整

### 2. 保持绝对定位但调整偏移

**Alternative:** 调整现有的 `top-1/2 -translate-y-1/2` 定位方式

**Rationale for choosing flexbox:**
- 当前方式可能因图标内部尺寸导致视觉偏移
- flexbox 提供更可预测的居中效果

## UI Design

```
当前实现:
┌─────────────────────────────┐
│ 🔍 搜索备注...        │  ← 图标可能略微偏移
└─────────────────────────────┘

修复后:
┌─────────────────────────────┐
│ 🔍 搜索备注...        │  ← 图标完美居中
└─────────────────────────────┘
```

## Implementation Notes

修改 `src/components/PasswordGenerator.tsx` 第 222-238 行的搜索框实现：
- 将图标包装在 `div` 中，使用 `absolute inset-y-0 left-3 flex items-center`
- 或者使用 `flex` 布局重构整个搜索框组件
