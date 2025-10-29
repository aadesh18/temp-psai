#!/bin/bash

# VendorShield Pro PWA Deployment Script
# Builds and validates PWA for deployment

echo "🌐 Deploying VendorShield Pro PWA..."

# Build the application
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix the errors and try again."
    exit 1
fi

# Validate PWA requirements
echo "🔍 Validating PWA requirements..."

# Check for manifest.json
if [ ! -f "dist/manifest.json" ]; then
    echo "❌ Error: manifest.json not found in build output"
    exit 1
fi

# Check for service worker
if [ ! -f "dist/sw.js" ]; then
    echo "❌ Error: Service worker (sw.js) not found in build output"
    exit 1
fi

# Check for required icons
if [ ! -f "dist/icons/icon-192x192.png" ]; then
    echo "⚠️ Warning: icon-192x192.png not found"
fi

if [ ! -f "dist/icons/icon-512x512.png" ]; then
    echo "⚠️ Warning: icon-512x512.png not found"
fi

echo "✅ PWA validation complete!"
echo ""
echo "Your PWA is ready for deployment from the ./dist directory"
echo ""
echo "Deployment checklist:"
echo "1. ✅ Web app manifest present"
echo "2. ✅ Service worker configured"
echo "3. ✅ Build output ready"
echo ""
echo "Remember to:"
echo "- Deploy to HTTPS hosting (required for PWA)"
echo "- Test on mobile devices"
echo "- Verify push notifications work"
echo "- Check offline functionality"