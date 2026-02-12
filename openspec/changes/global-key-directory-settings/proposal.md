## Why

Currently, the key management feature has a directory selection function that doesn't work properly. Users cannot change the default key save location from `~/.tools-encryption/keys`, and this setting should be a global preference that persists across all encryption operations (text encryption, key generation, batch processing). The current implementation has a non-functional directory selector that provides no user feedback or actual persistence.

## What Changes

- **Fix directory selection**: Make the directory picker functional in key management UI
- **Global key directory setting**: Create a persistent global preference for key storage location
- **Text encryption key save**: Add ability to save generated encryption keys/passwords to the global key directory
- **Preference persistence**: Ensure selected directory persists across app restarts
- **UI feedback**: Add visual confirmation when directory is successfully changed

## Capabilities

### New Capabilities

- **global-settings**: User-configurable global application settings (key directory, preferences)
- **key-save**: Ability to save generated keys and passwords from encryption operations to the key directory

### Modified Capabilities

- **key-management**: Fix non-functional directory selection, add persistence to key directory preference

## Impact

### Affected Code

- **src/components/KeyGenerator.tsx**: Directory selection already exists but non-functional
- **src/components/TextEncryptor.tsx**: Add option to save generated encryption keys
- **src/components/PasswordGenerator.tsx**: Already has directory selection, verify it works
- **src/lib/tauri.ts**: Add/set/remove global preferences functions
- **src/App.tsx**: May need global settings UI section

### New Dependencies

- None (using existing Tauri preference store APIs)

### Files to Create

- **src/lib/settings.ts**: Global settings management module
- **src/components/ui/Settings.tsx** (optional): Settings UI component

### Breaking Changes

None - this is a bug fix and feature enhancement
