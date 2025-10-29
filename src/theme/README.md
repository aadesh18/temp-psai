# Theme System - Quick Start Guide

## What is this?

This folder contains the **global theme system** for PropertyShieldAI. It's your single source of truth for all design tokens (colors, spacing, typography, shadows, etc.).

## Files in this folder

- **`tokens.ts`** - TypeScript design tokens (colors, spacing, typography, shadows, etc.)
- **`index.css`** - CSS variables and utility classes that sync with tokens.ts

## Quick Example

### Before (without theme system):

```tsx
// ❌ Hardcoded colors - won't update when theme changes
<button className="bg-[#E62727] text-white hover:bg-[#c71f1f]">
  Submit
</button>
```

### After (with theme system):

```tsx
// ✅ Using semantic tokens - automatically updates when theme changes!
<button className="bg-primary text-primary-foreground hover:bg-primary/90">
  Submit
</button>
```

## How to change theme colors

**Step 1:** Open `tokens.ts` and change the color:

```typescript
export const colors = {
  brand: {
    primary: '#E62727',      // ← Change this!
    primaryDark: '#c71f1f',  // ← And this!
  },
  // ...
}
```

**Step 2:** Update `index.css` with the new HSL values:

```css
:root {
  --primary: 0 79% 53%; /* ← Update to new color in HSL */
}
```

**Step 3:** Done! All components using `bg-primary` will automatically update.

## Using tokens in components

### Option 1: Tailwind Classes (Recommended)

```tsx
<div className="bg-primary text-primary-foreground">
  Uses theme tokens
</div>
```

### Option 2: CSS Variables

```tsx
<div style={{ backgroundColor: 'var(--glass-bg)' }}>
  Custom style with theme
</div>
```

### Option 3: Theme Context (For programmatic access)

```tsx
import { useTheme } from '@/context/ThemeContext';

function MyComponent() {
  const { getColor, tokens } = useTheme();

  const primaryColor = getColor('brand.primary'); // '#E62727'

  return <div style={{ color: primaryColor }}>Dynamic color</div>;
}
```

## Available Semantic Tokens

**Colors:**
- `bg-primary` / `text-primary` - Brand primary color (#E62727)
- `bg-secondary` / `text-secondary` - Secondary color
- `bg-accent` / `text-accent` - Accent color (#1E93AB teal)
- `bg-background` / `text-foreground` - Background and text
- `bg-destructive` - Destructive/error actions
- `bg-muted` / `text-muted-foreground` - Muted/subtle content

**Status Colors:**
- `bg-status-ready` - Green (#10b981)
- `bg-status-warning` - Amber (#f59e0b)
- `bg-status-danger` - Red (#ef4444)

**Borders:**
- `border-border` - Default border color
- `border-primary` - Primary border
- `border-accent` - Accent border

## Utility Classes

**Glass Morphism:**
```tsx
<div className="glass-morphism">Blurred glass effect</div>
<div className="glass-card">Premium glass card</div>
```

**Interactive Effects:**
```tsx
<div className="hover-lift">Hover to scale + shadow</div>
<div className="interactive">Scale on hover/click</div>
```

**Animations:**
```tsx
<div className="animate-shimmer">Shimmer effect</div>
<div className="animate-float">Floating animation</div>
<div className="animate-slide-up">Slide up</div>
```

**Shadows:**
```tsx
<div className="shadow-premium">Premium shadow</div>
<div className="shadow-3d">3D shadow</div>
<div className="shadow-glow">Soft glow</div>
```

## TypeScript Support

Full autocomplete for all tokens:

```typescript
import { theme } from '@/theme/tokens';

theme.colors.brand.primary        // '#E62727'
theme.spacing.card                // '1.5rem'
theme.typography.fontSize.lg      // { size: '1.125rem', lineHeight: '1.75rem' }
theme.shadows.premium             // '0 20px 25px...'
```

## Dark Mode

All semantic tokens automatically adapt to dark mode:

```tsx
// This will be cream in light mode, dark gray in dark mode
<div className="bg-background text-foreground">
  Auto-adapts to theme!
</div>
```

Toggle dark mode:
```tsx
import { useTheme } from '@/context/ThemeContext';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>Toggle Theme</button>;
}
```

## Need Help?

- **Full documentation**: See [THEME_SYSTEM.md](../../THEME_SYSTEM.md) in the root folder
- **Token definitions**: See [tokens.ts](./tokens.ts)
- **CSS variables**: See [index.css](./index.css)
- **Theme context**: See [src/context/ThemeContext.tsx](../context/ThemeContext.tsx)

## Quick Reference Card

| Need | Use This |
|------|----------|
| Primary color | `bg-primary` or `var(--primary)` |
| Background | `bg-background` |
| Text color | `text-foreground` |
| Border | `border-border` |
| Status color | `bg-status-ready/warning/danger` |
| Glass effect | `glass-morphism` class |
| Hover effect | `hover-lift` class |
| Access in JS | `useTheme().getColor('brand.primary')` |
| Change theme globally | Edit `tokens.ts` + `index.css` |

---

**Remember:** Always use semantic tokens instead of hardcoded colors! 🎨
