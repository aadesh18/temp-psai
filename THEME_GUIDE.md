# Theme System Guide

## Changing the Background Color

The theme system is now centralized! You only need to change the background color in **ONE place**: `src/theme/tokens.ts`

### Step-by-Step Process:

1. **Edit `src/theme/tokens.ts`**
   ```typescript
   light: {
     background: '#F0F9FF',   // Change this color!
     // ... rest of the theme
   }
   ```

2. **Run the sync script**
   ```bash
   npm run sync-theme
   ```

   Or directly:
   ```bash
   node scripts/sync-theme.js
   ```

   This will automatically update:
   - ✅ `src/theme/index.css` - Converts hex to HSL for CSS variables
   - ✅ `public/manifest.json` - Updates PWA manifest
   - ✅ `index.html` - Updates dynamic PWA manifests

3. **Restart your dev server**
   ```bash
   npm run dev
   ```

4. **Hard refresh your browser**
   - Mac: `Cmd + Shift + R`
   - Windows: `Ctrl + Shift + R`

### How It Works

```
┌─────────────────────────┐
│  src/theme/tokens.ts    │  ← Single source of truth
│  background: '#F0F9FF'  │     Change color here
└───────────┬─────────────┘
            │
            ↓
   node scripts/sync-theme.js
            │
            ↓
   ┌────────┴────────────────────────┐
   │                                 │
   ↓                                 ↓
┌──────────────────────┐    ┌──────────────────┐
│ src/theme/index.css  │    │ manifest files   │
│ --background: HSL    │    │ background_color │
└──────────────────────┘    └──────────────────┘
            │
            ↓
   ┌────────────────────┐
   │ All components use │
   │ bg-background or   │
   │ var(--background)  │
   └────────────────────┘
```

### File Structure

```
src/
├── theme/
│   ├── tokens.ts       ← CHANGE COLOR HERE
│   └── index.css       ← Auto-synced by script
├── index.css           ← Just imports theme/index.css
public/
└── manifest.json       ← Auto-synced by script
index.html              ← Auto-synced by script
scripts/
└── sync-theme.js       ← Run this after changing colors
```

### Example Color Changes

```typescript
// Light blue (current)
background: '#F0F9FF'

// Light gray
background: '#F5F5F5'

// Light green
background: '#F0FDF4'

// Light purple
background: '#FAF5FF'
```

### Troubleshooting

**Q: I changed the color but don't see it?**
- ✅ Did you run `node scripts/sync-theme.js`?
- ✅ Did you restart your dev server?
- ✅ Did you hard refresh your browser?
- ✅ Did you clear site data in DevTools?

**Q: The script fails?**
- Check that the background color in `tokens.ts` is in hex format (e.g., `#F0F9FF`)
- Make sure the format matches: `background: '#HEXCODE',`

**Q: Can I change other colors the same way?**
- Currently, only the background color is auto-synced
- Other colors in `tokens.ts` need manual CSS variable updates
- You can extend the sync script to handle more colors

### Benefits of This System

✨ **Single Source of Truth** - One place to change colors
🚀 **Automatic Propagation** - Script syncs everything
🎨 **Type Safety** - TypeScript tokens with autocomplete
📝 **No Manual Conversion** - Hex → HSL done automatically
🔄 **Consistent** - Same color everywhere
