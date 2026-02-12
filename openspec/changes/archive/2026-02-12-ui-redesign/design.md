## Context

The current desktop encryption tool (Tauri + React + Tailwind CSS) has functional code but lacks design consistency:
- Font sizes range from 9px to 16px with no systematic scale
- Icons are inline SVGs duplicated across components
- Colors use raw Tailwind classes without semantic abstraction
- No reusable component library
- Dark mode support is basic

**Current Tech Stack:**
- React 19.1.0 with TypeScript
- Tailwind CSS (utility-first)
- Tauri for desktop shell
- Vite for building

## Goals / Non-Goals

**Goals:**
- Establish a systematic type scale (12px base, major third ratio)
- Standardize on Lucide React for all icons
- Create a theme system with CSS custom properties
- Build a reusable component library (Button, Input, Card, Badge)
- Improve accessibility (contrast, focus states, keyboard nav)
- Maintain all existing functionality

**Non-Goals:**
- No functional behavior changes
- No new features
- No breaking API changes
- No dependency on build-time CSS-in-JS solutions

## Decisions

### 1. Icon Library: Lucide React over Heroicons

**Choice:** Lucide React

**Rationale:**
- More comprehensive icon set (1000+ vs 300+)
- Consistent 2px stroke width matches design needs
- Tree-shakeable, smaller bundle size for similar usage
- Better TypeScript support
- More frequent updates and community activity

**Alternatives considered:**
- **Heroicons**: Official Tailwind icons but smaller set, 1.5px stroke
- **Tabler Icons**: Larger set but heavier bundle
- **Phosphor Icons**: Good but different stroke aesthetic

### 2. Font Strategy: System Fonts with CDN Fallback

**Choice:** Use Google Fonts CDN for Noto Sans SC with local system fallback

**Rationale:**
- Noto Sans SC provides excellent Chinese character rendering
- CDN approach avoids build complexity
- System fallback ensures offline functionality
- No font file bloat in application bundle

**Alternatives considered:**
- **Bundled fonts**: Increases app size significantly
- **Pure system fonts**: Inconsistent across platforms

### 3. Theme Implementation: CSS Variables + Tailwind Config

**Choice:** Define CSS variables in `:root` and extend Tailwind to reference them

**Rationale:**
- Runtime theme switching without re-render
- Tailwind integration remains seamless
- Easy to extend for future theme customizations
- Better performance than context-based theme providers

**Alternatives considered:**
- **next-themes**: Overkill for single-window Tauri app
- **CSS-in-JS**: Adds runtime overhead

### 4. Component Architecture: Atomic Design Pattern

**Choice:** Organize components as atoms (Button, Icon) → molecules (Card, Badge)

**Rationale:**
- Clear composition patterns
- Easy to test and maintain
- Scales well for future additions

**Directory structure:**
```
src/components/
├── ui/              # Reusable UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   ├── Icon.tsx
│   └── index.ts
└── features/        # Feature-specific components
    ├── TextEncryptor/
    ├── KeyGenerator/
    ├── BatchEncryptor/
    └── PasswordGenerator/
```

### 5. Tailwind Configuration Extension

**Choice:** Extend theme with design tokens rather than arbitrary values

**Rationale:**
- Type safety with tailwind-ts
- Predictable spacing/sizing
- Easier to maintain consistency

**Configuration approach:**
```js
theme: {
  extend: {
    fontSize: {
      xs: ['12px', '18px'],
      sm: ['14px', '21px'],
      base: ['16px', '24px'],
      // ...
    },
    spacing: {
      3: '12px',
      5: '20px',
      // Custom 4px-based scale
    }
  }
}
```

## Risks / Trade-offs

### Risk: Google Fonts CDN dependency
**Risk:** Offline app may show degraded fonts if no internet

**Mitigation:** System font fallback chain ensures text remains readable

### Risk: Component refactoring may introduce bugs
**Risk:** Replacing inline code with components could break functionality

**Mitigation:**
- Incremental refactoring, one component at a time
- Comprehensive testing after each change
- Keep existing props interface where possible

### Trade-off: Initial development time vs long-term maintainability
**Trade-off:** Setting up design system takes time upfront

**Outcome:** Faster future development, consistent UI across app

## Migration Plan

1. **Phase 1: Infrastructure** (Setup)
   - Install Lucide React
   - Configure Tailwind with design tokens
   - Add Google Fonts link to index.html
   - Create CSS variables for themes

2. **Phase 2: UI Components** (Build library)
   - Create base components: Button, Input, Card, Badge, Icon
   - Add Storybook-style documentation in comments

3. **Phase 3: Feature Refactoring** (Migrate components)
   - Refactor TextEncryptor to use new UI components
   - Refactor KeyGenerator to use new UI components
   - Refactor BatchEncryptor to use new UI components
   - Refactor PasswordGenerator to use new UI components

4. **Phase 4: Layout Polish** (Final touches)
   - Update App.tsx sidebar with new components
   - Verify dark mode consistency
   - Test all functionality

## Open Questions

None - design approach is straightforward refactoring with clear technical choices.
