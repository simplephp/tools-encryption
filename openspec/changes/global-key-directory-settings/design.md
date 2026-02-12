## Context

The encryption tool currently has directory selection UI in KeyGenerator and PasswordGenerator components, but these have issues:
- The directory picker function exists but doesn't properly persist changes
- KeyGenerator uses `saveKeysDirPreference`/`loadKeysDirPreference` but the flow may be broken
- PasswordGenerator uses `savePasswordsDirPreference`/`loadPasswordsDirPreference`
- TextEncryptor has no way to save generated encryption keys/passwords
- No centralized settings management exists

**Current Tech Stack:**
- React 19.1.0 with TypeScript
- Tauri for desktop shell (provides `@tauri-apps/plugin-persist` for preferences)
- Existing preference functions in `src/lib/tauri.ts`

## Goals / Non-Goals

**Goals:**
- Create a centralized settings module for global preferences
- Fix the non-functional directory selection in KeyGenerator
- Add ability to save AES/Simple encryption keys from TextEncryptor
- Ensure all key operations use the globally configured directory
- Provide clear UI feedback for settings changes
- Maintain backward compatibility with existing key storage

**Non-Goals:**
- No changes to RSA key generation or storage (already works)
- No changes to password generator (already has working directory selection)
- No new external dependencies beyond existing Tauri APIs
- No UI redesign of settings (use existing Card component patterns)

## Decisions

### 1. Settings Storage: Tauri Persist Store

**Choice:** Use Tauri's built-in preference store via existing functions

**Rationale:**
- Already implemented in Rust backend (`save_keys_dir_preference`, `load_keys_dir_preference`)
- Provides automatic persistence across app restarts
- Platform-specific storage (Registry on Windows, plist on macOS, JSON on Linux)
- No additional dependencies needed

**Alternatives considered:**
- **localStorage**: Not accessible from Tauri Rust backend
- **Custom JSON file**: Requires manual serialization, more error handling

### 2. Centralized Settings Module

**Choice:** Create `src/lib/settings.ts` as a singleton settings manager

**Rationale:**
- Single source of truth for global settings
- Provides React-friendly hooks (useState, useEffect integration)
- Caches settings to avoid repeated Tauri invokes
- Easy to test and mock

**Module Structure:**
```typescript
interface GlobalSettings {
  keyDirectory: string | null;
}

// Functions:
- getGlobalSettings(): Promise<GlobalSettings>
- setKeyDirectory(dir: string): Promise<void>
- useKeyDirectory(): React hook returning [dir, setDir]
```

### 3. Key Saving from TextEncryptor

**Choice:** Add a "Save Key" button next to the encryption result

**Rationale:**
- Keeps the action contextually close to the encryption result
- Similar pattern to existing "Copy" and "Save" buttons
- Simple modal prompt for key name (reuse existing Input component)

**Implementation:**
- For AES/Simple encryption: prompt for key name, save as text file
- For RSA/Hybrid: keys already exist in key directory, no save needed
- Saved keys use same timestamp format as generated keys

### 4. Directory Selection UI Pattern

**Choice:** Use existing pattern from PasswordGenerator with fixes

**Rationale:**
- PasswordGenerator already has working directory selection
- Reuse the same UI: "选择" button → directory picker → display shortened path
- Fixes needed: ensure `saveDir` is actually passed to Tauri functions

**Bug Fix:**
The current KeyGenerator code may not be passing the selected `saveDir` to `generateKeyPair`. Need to verify the flow:
1. User clicks directory picker → `open()` dialog
2. User confirms → `setSaveDir(selected)` + `saveKeysDirPreference(selected)`
3. Generate key → `generateKeyPair(name, saveDir || undefined)`

## Risks / Trade-offs

### Risk: Directory selection still doesn't work after fix
**Risk:** The Rust backend may have issues with `saveDir` parameter

**Mitigation:**
- Test directory selection immediately after fix
- Add console logging to verify `saveDir` is passed correctly
- Check Rust backend implementation if issue persists

### Risk: Saved keys confuse users with generated keys
**Risk:** Users may not distinguish between saved encryption keys and generated RSA key pairs

**Mitigation:**
- Use clear naming: "saved-key-" prefix for saved keys
- Display key type in KeySelector (RSA vs saved)
- Consider separate storage location for saved keys

### Risk: Breaking existing user setups
**Risk:** Users who have customized directories may lose their settings

**Mitigation:**
- Keep existing preference keys unchanged
- Default to `~/.tools-encryption/keys` if preference is missing
- No migration needed (preferences are additive)

### Trade-off: Settings UI location
**Trade-off:** Could add a dedicated Settings page vs inline settings

**Decision:** Keep settings inline where they're used
- KeyGenerator: directory selection already in UI
- TextEncryptor: add "Save Key" button inline with results
- Future: could add global settings page if more settings are needed

## Migration Plan

### Phase 1: Create Settings Module
1. Create `src/lib/settings.ts` with global settings functions
2. Add TypeScript types for GlobalSettings
3. Implement caching layer

### Phase 2: Fix KeyGenerator Directory Selection
1. Verify current `saveDir` flow
2. Fix any bugs in directory selection logic
3. Add success/error feedback messages
4. Test persistence across restarts

### Phase 3: Add Key Save to TextEncryptor
1. Add "Save Key" button for AES/Simple encryption results
2. Implement key name prompt modal
3. Save key to global key directory
4. Refresh KeySelector after save

### Phase 4: Testing
1. Test directory selection in KeyGenerator
2. Test key saving from TextEncryptor (AES, Simple)
3. Test persistence across app restarts
4. Verify KeySelector shows saved keys

### Rollback Strategy
- Changes are additive; no breaking changes to existing code
- If issues arise, can revert to previous KeyGenerator implementation
- Preference store changes are backward compatible

## Open Questions

None - design is straightforward based on existing patterns and requirements.
