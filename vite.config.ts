import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react({
      jsxRuntime: 'automatic',
      babel: {
        plugins: [],
      },
    }),
    mode === 'development' &&
    componentTagger(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png', 'icons/**/*.png'],
      manifest: {
        name: 'PropertyShield Resident Portal',
        short_name: 'Resident',
        description: 'Your property management portal - submit requests, track maintenance, and more',
        theme_color: '#4f46e5',
        background_color: '#1f2937',
        display: 'standalone',
        orientation: 'portrait-primary',
        scope: '/',
        start_url: '/tenant',
        categories: ['lifestyle', 'utilities'],
        icons: [
          {
            src: '/icons/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'maskable any'
          },
          {
            src: '/icons/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable any'
          }
        ],
        shortcuts: [
          {
            name: 'Submit Request',
            short_name: 'Request',
            description: 'Submit a maintenance request',
            url: '/tenant?tab=requests',
            icons: [{ src: '/icons/icon-192x192.png', sizes: '96x96' }]
          },
          {
            name: 'Messages',
            short_name: 'Messages',
            description: 'View property messages',
            url: '/tenant?tab=communication',
            icons: [{ src: '/icons/icon-192x192.png', sizes: '96x96' }]
          }
        ]
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 20 * 1024 * 1024, // 20 MB limit
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/.*\.supabase\.co\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'supabase-cache',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 // 24 hours
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^https:\/\/.*\.lovableproject\.com\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 30 // 30 minutes
              }
            }
          }
        ]
      },
      devOptions: {
        enabled: false,  // Disable PWA in development to avoid constant refresh prompts
        type: 'module'
      }
    })
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@radix-ui/react-scroll-area": path.resolve(__dirname, "./src/shims/radix-scroll-area.tsx"),
      // Force single React instance to avoid "invalid hook call" due to duplicates
      "react": path.resolve(__dirname, "./node_modules/react"),
      "react-dom": path.resolve(__dirname, "./node_modules/react-dom"),
      "react/jsx-runtime": path.resolve(__dirname, "./node_modules/react/jsx-runtime.js"),
      "react/jsx-dev-runtime": path.resolve(__dirname, "./node_modules/react/jsx-dev-runtime.js"),
    },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@radix-ui/react-slot",
      "@radix-ui/react-tabs",
      "@radix-ui/react-direction"
    ],
  },
  optimizeDeps: {
    include: [
      // keep minimal includes; do not prebundle react to avoid duplicate instances
      "@radix-ui/react-slot",
      "@radix-ui/react-tabs",
    ],
    exclude: [
      "@radix-ui/react-scroll-area"
    ],
    esbuildOptions: {
      jsx: 'automatic',
    },
  },
  define: {
    __DUMMY_BUILD_KEY__: JSON.stringify('rebuild-001'), // bump this string to force clean rebuild
  },
  build: {
    sourcemap: true,
    minify: false,
    rollupOptions: {
      external: [],
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'radix-vendor': ['@radix-ui/react-slot'],
        },
      }
    }
  },
}));
