#!/usr/bin/env node

const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const { build } = require('vite');
const path = require('path');

async function analyzeBundles() {
  console.log('Building and analyzing bundle...');
  
  try {
    await build({
      build: {
        rollupOptions: {
          output: {
            manualChunks: {
              vendor: ['react', 'react-dom'],
              router: ['react-router-dom'],
              ui: ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
            },
          },
        },
      },
      plugins: [
        {
          name: 'bundle-analyzer',
          generateBundle(options, bundle) {
            const bundleInfo = {};
            Object.keys(bundle).forEach(fileName => {
              const chunk = bundle[fileName];
              if (chunk.type === 'chunk') {
                bundleInfo[fileName] = {
                  size: new TextEncoder().encode(chunk.code).length,
                  modules: chunk.modules ? Object.keys(chunk.modules).length : 0,
                };
              }
            });
            
            console.log('\nBundle Analysis:');
            console.table(bundleInfo);
            
            // Check for large chunks
            const largeBundles = Object.entries(bundleInfo).filter(([_, info]) => info.size > 250000);
            if (largeBundles.length > 0) {
              console.warn('\nWarning: Large bundles detected:');
              largeBundles.forEach(([name, info]) => {
                console.warn(`${name}: ${Math.round(info.size / 1024)}KB`);
              });
            }
          },
        },
      ],
    });
    
    console.log('\nBundle analysis complete! Check dist/ folder for output.');
  } catch (error) {
    console.error('Bundle analysis failed:', error);
    process.exit(1);
  }
}

analyzeBundles();