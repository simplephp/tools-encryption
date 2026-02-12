## Why

Currently users can change key/password save directories in individual components (KeyGenerator, PasswordGenerator), but there's no centralized view of all directory settings. Users can't easily see what directories they've configured, can't reset to defaults, and can't open these directories to view their contents. This leads to confusion when users change directories and forget the original location.

## What Changes

- **Add a dedicated Settings page** accessible from the left sidebar navigation
- **Display all configurable directories** in one place:
  - Keys directory (for RSA key pairs)
  - Passwords directory (for saved passwords)
  - Default directory indicator showing original/standard paths
- **Add "Reset to Default" button** for each directory setting
- **Add "Open Directory" button** to open the directory in Finder/File Explorer
- **Unified settings storage** using existing preference system

## Capabilities

### New Capabilities

- **settings-page**: Dedicated settings UI for managing application preferences including directory configurations
- **directory-management**: Ability to view, change, reset, and open configured directories

### Modified Capabilities

- **global-settings**: Extend existing global settings to include multi-directory management (keys, passwords, results)

## Impact

### Affected Code

- **src/App.tsx**: Add new "设置" tab to left sidebar navigation
- **src/components/Settings.tsx**: (NEW) Settings page component with directory cards
- **src/lib/settings.ts**: Extend to support multiple directory preferences (keys, passwords, results)
- **src-tauri/src/commands.rs**: Add command to open directory in file manager

### New Dependencies

- None (uses existing Tauri APIs and system commands)

### Files to Create

- **src/components/Settings.tsx**: Main settings page component

### Breaking Changes

None - this adds new functionality without changing existing behavior
