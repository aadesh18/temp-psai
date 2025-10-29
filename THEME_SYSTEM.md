# Global Theme System - PropertyShieldAI

## Overview

This project now has a **centralized global theme system** that serves as a single source of truth for all design tokens (colors, spacing, typography, shadows, etc.). When you change values in the theme files, they automatically update throughout the entire application.

## Architecture

### File Structure

```
src/
├── theme/aa
│   ├── tokens.ts           # TypeScript design tokens (single source of truth)
│   └── index.css           # CSS variables and utility classes
├── context/
│   └── ThemeContext.tsx    # Theme provider with helper functions
├── index.css               # Main styles (imports theme/index.css)
└── tailwind.config.ts      # Synced with theme tokens
```

## How It Works

### 1. Theme Tokens ([src/theme/tokens.ts](src/theme/tokens.ts))

This is your **single source of truth**. All design tokens are defined here:

```typescript
import { theme } from '@/theme/tokens';

// Access tokens programmatically
theme.colors.brand.primary      // '#E62727'
theme.spacing.card              // '1.5rem'
theme.typography.fontSize.lg    // { size: '1.125rem', lineHeight: '1.75rem' }
theme.shadows.premium           // '0 20px 25px...'
```

**Available Token Categories:**
- `colors` - Brand colors, semantic colors (light/dark), status colors, extended palettes
- `spacing` - Base spacing scale + semantic spacing
- `typography` - Font families, sizes, weights, letter spacing, line heights
- `borderRadius` - Border radius scale
- `shadows` - Standard shadows, 3D effects, premium effects, status shadows
- `transitions` - Duration and timing functions
- `animations` - Predefined animations
- `breakpoints` - Responsive breakpoints
- `zIndex` - Z-index scale

### 2. CSS Variables ([src/theme/index.css](src/theme/index.css))

All tokens are exposed as CSS variables that work with Tailwind:

```css
/* Light mode */
:root {
  --primary: 0 79% 53%;           /* #E62727 */
  --background: 51 21% 94%;       /* #F3F2EC */
  --glass-bg: rgba(243, 242, 236, 0.7);
  /* ... and more */
}

/* Dark mode */
.dark {
  --primary: 0 0% 98%;            /* #FAFAFA */
  --background: 0 0% 10%;         /* #191919 */
  /* ... and more */
}
```

### 3. Theme Context ([src/context/ThemeContext.tsx](src/context/ThemeContext.tsx))

Access theme values in React components:

```typescript
import { useTheme } from '@/context/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme, tokens, getColor, getSpacing } = useTheme();

  // Current theme mode
  console.log(theme); // 'light' or 'dark'

  // Access all tokens
  console.log(tokens.colors.brand.primary); // '#E62727'

  // Helper functions
  const primaryColor = getColor('brand.primary'); // '#E62727'
  const cardPadding = getSpacing('card');         // '1.5rem'

  return <button onClick={toggleTheme}>Toggle Theme</button>;
}
```

## Usage Guide

### ✅ RECOMMENDED: Using Semantic Tokens

**Use Tailwind's semantic classes** for colors and styles:

```tsx
// ✅ GOOD - Uses theme tokens (auto-updates when theme changes)
<button className="bg-primary text-primary-foreground hover:bg-primary/90">
  Click me
</button>

<div className="bg-background text-foreground border-border">
  Content
</div>

<span className="text-accent bg-accent/10">
  Accent text
</span>
```

**Available Semantic Classes:**
- Colors: `bg-primary`, `text-primary`, `bg-secondary`, `bg-accent`, `bg-destructive`
- Foregrounds: `text-primary-foreground`, `text-secondary-foreground`, etc.
- Borders: `border-border`, `border-primary`, `border-accent`
- Status: `bg-status-ready`, `bg-status-warning`, `bg-status-danger`

### ✅ Using CSS Variables Directly

```tsx
// ✅ GOOD - For custom styles
<div style={{ backgroundColor: 'var(--glass-bg)' }}>
  Glass effect
</div>

<div className="shadow-[0_0_20px_var(--primary)]">
  Custom shadow with theme color
</div>
```

### ✅ Using Theme Context for Dynamic Styles

```tsx
// ✅ GOOD - For computed or conditional styles
import { useTheme } from '@/context/ThemeContext';

function MyComponent() {
  const { getColor, tokens } = useTheme();

  return (
    <div style={{
      background: `linear-gradient(135deg, ${getColor('brand.primary')}, ${getColor('brand.primaryDark')})`
    }}>
      Dynamic gradient
    </div>
  );
}
```

### ❌ AVOID: Hardcoded Hex Values

```tsx
// ❌ BAD - Hardcoded color (won't update when theme changes)
<button className="bg-[#E62727] text-white">
  Click me
</button>

// ✅ BETTER - Use semantic token
<button className="bg-primary text-primary-foreground">
  Click me
</button>
```

## Changing Theme Colors

### To Change a Color Globally:

**Step 1:** Update [src/theme/tokens.ts](src/theme/tokens.ts)

```typescript
export const colors = {
  brand: {
    primary: '#E62727',      // Change this to your new color!
    primaryDark: '#c71f1f',  // Change hover state too
    // ...
  },
  // ...
}
```

**Step 2:** Update [src/theme/index.css](src/theme/index.css) CSS variables

```css
:root {
  --primary: 0 79% 53%; /* Update to new color in HSL format */
  --brand-primary-rgb: 230, 39, 39; /* Update to RGB format */
}
```

**Step 3 (Optional):** If you changed RGB values, update [tailwind.config.ts](tailwind.config.ts)

That's it! All components using semantic tokens will automatically update.

## Migration Status Report

### Current State Analysis

**Total Files Scanned:** 777 TypeScript/React files

**Hardcoded Color Occurrences:**
- Tailwind bracket notation (`bg-[#E62727]`): **38 occurrences** in 14 files
- Direct hex references (`#E62727`): **78 occurrences** in 18 files

**Theme-Ready Components:**
- Using semantic tokens (`bg-primary`, etc.): **56+ files** ✅
- Fully theme-ready UI components: **50+ components** in `src/components/ui/` ✅

### Files with Hardcoded Values (Needs Refactoring)

#### High Priority - Core Components:
1. [src/components/ui/button.tsx](src/components/ui/button.tsx) - 6 occurrences
   - Line 13: `bg-[#E62727]` → Should use `bg-primary`
   - Line 13: `hover:bg-[#c71f1f]` → Should use `hover:bg-primary/90`
   - Line 17-21: Multiple `bg-[#E62727]` and `text-[#E62727]`

2. [src/components/ui/card.tsx](src/components/ui/card.tsx) - 3 occurrences
   - Line 40: `[&>svg]:text-[#E62727]` → Should use CSS variable

3. [src/components/layout/sidebar/](src/components/layout/sidebar/) - 6 files
   - SidebarHeader.tsx - 3 occurrences
   - SidebarNavigation.tsx - 3 occurrences
   - AppSidebar.tsx - 2 occurrences

4. [src/components/dashboard/](src/components/dashboard/)
   - HorizontalScrollButtons.tsx - 4 occurrences
   - CommunicationHub.tsx - 1 occurrence
   - DashboardHeader.tsx - 1 occurrence

#### Already Theme-Ready (No Changes Needed) ✅

These components are already using semantic tokens:
- All shadcn/ui components: Badge, Calendar, Checkbox, Command, Dialog, etc.
- Analytics components: 10+ files
- Tenant components: 5+ files
- Risk mapping components: 4+ files
- Pattern detection components: 4+ files

### Quick Migration Examples

**Before:**
```tsx
<button className="bg-[#E62727] text-white hover:bg-[#c71f1f]">
  Submit
</button>
```

**After:**
```tsx
<button className="bg-primary text-primary-foreground hover:bg-primary/90">
  Submit
</button>
```

**Before:**
```tsx
<div className="border-[#DCDCDC] bg-[#F3F2EC]">
  Content
</div>
```

**After:**
```tsx
<div className="border-border bg-background">
  Content
</div>
```

## Utility Classes Available

### Glass Morphism
```tsx
<div className="glass-morphism">
  Blurred background with theme-aware colors
</div>

<div className="glass-card">
  Premium glass card effect
</div>
```

### Interactive Effects
```tsx
<div className="hover-lift">
  Hover to scale and add shadow
</div>

<div className="interactive">
  Scale on hover, shrink on click
</div>
```

### Status Indicators
```tsx
<span className="status-indicator status-ready" />
<span className="status-indicator status-warning" />
<span className="status-indicator status-danger" />
```

### Animations
```tsx
<div className="animate-shimmer">Shimmer effect</div>
<div className="animate-float">Floating animation</div>
<div className="animate-slide-up">Slide up on mount</div>
<div className="animate-pulse-slow">Slow pulse</div>
```

### Text Gradients
```tsx
<h1 className="gradient-text">Colorful gradient text</h1>
<h1 className="gradient-text-red">Brand gradient text</h1>
```

### Shadows
```tsx
<div className="shadow-premium">Premium shadow</div>
<div className="shadow-3d">3D shadow effect</div>
<div className="shadow-glow">Soft glow</div>
```

## TypeScript Support

Full autocomplete support for all tokens:

```typescript
import { theme, ColorToken, SpacingToken } from '@/theme/tokens';

// TypeScript will autocomplete all available tokens
const myColor: ColorToken = 'brand.primary';
const mySpacing: SpacingToken = 'card';

// Access with type safety
const color = theme.colors.brand.primary; // string
const spacing = theme.spacing.card;       // string
const fontSize = theme.typography.fontSize.lg; // { size: string, lineHeight: string }
```

## Dark Mode Support

All theme colors automatically adapt to dark mode:

```tsx
// This automatically changes colors in dark mode
<div className="bg-background text-foreground border-border">
  Adapts to light/dark mode
</div>

// Manual dark mode variants still work
<div className="bg-white dark:bg-gray-900">
  Custom dark mode
</div>
```

Toggle dark mode:
```tsx
import { useTheme } from '@/context/ThemeContext';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme}>
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}
```

## Best Practices

### ✅ DO:
1. Use semantic tokens (`bg-primary`) for all colors
2. Use CSS variables for custom styles (`var(--glass-bg)`)
3. Update [src/theme/tokens.ts](src/theme/tokens.ts) for theme changes
4. Keep Tailwind config in sync with tokens
5. Use TypeScript autocomplete for token access

### ❌ DON'T:
1. Use hardcoded hex colors (`bg-[#E62727]`)
2. Use inline hex styles (`style={{ color: '#E62727' }}`)
3. Create duplicate color definitions
4. Skip dark mode considerations
5. Modify CSS variables directly (change tokens.ts instead)

## Migration Priority

### Phase 1 (High Priority) - Core Components
Migrate hardcoded colors in:
- [ ] [src/components/ui/button.tsx](src/components/ui/button.tsx)
- [ ] [src/components/ui/card.tsx](src/components/ui/card.tsx)
- [ ] Sidebar components (6 files)

### Phase 2 (Medium Priority) - Dashboard
Migrate:
- [ ] Dashboard components (3 files)
- [ ] Layout components (3 files)

### Phase 3 (Low Priority) - Optional
- [ ] Update any remaining inline styles
- [ ] Add more semantic tokens as needed

## Benefits

✅ **Change once, update everywhere** - Modify theme tokens to update the entire app
✅ **Type-safe** - Full TypeScript autocomplete and type checking
✅ **Dark mode ready** - All colors automatically adapt to dark mode
✅ **Consistent design** - Single source of truth prevents color drift
✅ **Maintainable** - Easy to understand and modify theme values
✅ **Performance** - CSS variables are performant and lightweight
✅ **Developer experience** - Autocomplete, documentation, and clear patterns

## Next Steps

1. **Start migrating** high-priority components (button.tsx, card.tsx)
2. **Test changes** by modifying theme colors in tokens.ts
3. **Document custom tokens** if you add new colors or styles
4. **Share with team** - Everyone should use semantic tokens for new components

## Questions?

Check the following files for reference:
- [src/theme/tokens.ts](src/theme/tokens.ts) - All design tokens
- [src/theme/index.css](src/theme/index.css) - CSS variables and utilities
- [src/context/ThemeContext.tsx](src/context/ThemeContext.tsx) - React context API
- [tailwind.config.ts](tailwind.config.ts) - Tailwind configuration

Happy theming! 🎨
