#!/bin/bash

# VendorShield Pro Mobile Build Script
# This script builds the PWA and prepares native apps for deployment

echo "🚀 Building VendorShield Pro Mobile App..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the web app
echo "🔨 Building web application..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Web build failed. Please fix the errors and try again."
    exit 1
fi

# Check if Capacitor is configured
if [ ! -f "capacitor.config.ts" ]; then
    echo "⚙️ Initializing Capacitor..."
    npx cap init
fi

# Add platforms if they don't exist
if [ ! -d "ios" ]; then
    echo "🍎 Adding iOS platform..."
    npx cap add ios
fi

if [ ! -d "android" ]; then
    echo "🤖 Adding Android platform..."
    npx cap add android
fi

# Update native platforms
echo "🔄 Updating native platforms..."
npx cap update

# Sync web app with native platforms
echo "🔄 Syncing with native platforms..."
npx cap sync

echo "✅ Build complete!"
echo ""
echo "Next steps:"
echo "1. For iOS: npx cap open ios"
echo "2. For Android: npx cap open android"
echo "3. Configure signing and build for app stores"
echo ""
echo "PWA is ready for deployment at: ./dist"