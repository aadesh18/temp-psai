#!/usr/bin/env node

/**
 * Theme Sync Script
 *
 * This script syncs the background color from tokens.ts to:
 * - src/theme/index.css (CSS variables in HSL format)
 * - public/manifest.json (PWA manifest)
 * - index.html (dynamic PWA manifests)
 *
 * Run this after changing colors in tokens.ts:
 * node scripts/sync-theme.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to convert hex to HSL
function hexToHSL(hex) {
  // Remove # if present
  hex = hex.replace('#', '');

  // Convert hex to RGB
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  h = Math.round(h * 360);
  s = Math.round(s * 100);
  l = Math.round(l * 100);

  return `${h} ${s}% ${l}%`;
}

// Helper to convert hex to rgba format
function hexToRGBA(hex, alpha = 0.7) {
  hex = hex.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Read tokens.ts
const tokensPath = path.join(__dirname, '../src/theme/tokens.ts');
const tokensContent = fs.readFileSync(tokensPath, 'utf-8');

// Extract background color from tokens.ts using regex
const bgMatch = tokensContent.match(/background:\s*['"]([#\w]+)['"]/);
if (!bgMatch) {
  console.error('❌ Could not find background color in tokens.ts');
  process.exit(1);
}

const bgHex = bgMatch[1];
const bgHSL = hexToHSL(bgHex);
const bgRGBA = hexToRGBA(bgHex, 0.7);

console.log(`🎨 Found background color: ${bgHex}`);
console.log(`   HSL: ${bgHSL}`);
console.log(`   RGBA: ${bgRGBA}`);

// Update theme/index.css
const themeCSSPath = path.join(__dirname, '../src/theme/index.css');
let themeCSSContent = fs.readFileSync(themeCSSPath, 'utf-8');

themeCSSContent = themeCSSContent.replace(
  /--background:\s*[\d\s%]+;\s*\/\*[^*]*\*\//,
  `--background: ${bgHSL}; /* ${bgHex} - Light blue */`
);

themeCSSContent = themeCSSContent.replace(
  /--glass-bg:\s*rgba\([^)]+\);/,
  `--glass-bg: ${bgRGBA};`
);

fs.writeFileSync(themeCSSPath, themeCSSContent);
console.log('✅ Updated src/theme/index.css');

// Update public/manifest.json
const manifestPath = path.join(__dirname, '../public/manifest.json');
const manifestContent = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
manifestContent.background_color = bgHex;
fs.writeFileSync(manifestPath, JSON.stringify(manifestContent, null, 2));
console.log('✅ Updated public/manifest.json');

// Update index.html
const indexHTMLPath = path.join(__dirname, '../index.html');
let indexHTMLContent = fs.readFileSync(indexHTMLPath, 'utf-8');

indexHTMLContent = indexHTMLContent.replace(
  /"background_color":\s*"#[A-Fa-f0-9]{6}"/g,
  `"background_color": "${bgHex}"`
);

fs.writeFileSync(indexHTMLPath, indexHTMLContent);
console.log('✅ Updated index.html');

console.log('\n🎉 Theme sync complete! Restart your dev server to see changes.');
