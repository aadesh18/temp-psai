// VendorShield Pro & MaintShield Service Worker
// Provides offline functionality, caching, and background sync for multiple apps

const CACHE_VERSION = 'v1.1.0';
const VENDOR_CACHE_NAME = 'vendorshield-' + CACHE_VERSION;
const MAINTENANCE_CACHE_NAME = 'maintshield-' + CACHE_VERSION;
const TENANT_CACHE_NAME = 'tenant-' + CACHE_VERSION;
const STATIC_CACHE_NAME = 'static-' + CACHE_VERSION;
const DYNAMIC_CACHE_NAME = 'dynamic-' + CACHE_VERSION;

// App-specific static assets
const VENDOR_STATIC_ASSETS = [
  '/vendor-tech',
  '/icons/vendor/icon-96x96.png',
  '/icons/vendor/icon-144x144.png',
  '/icons/vendor/icon-192x192.png',
  '/icons/vendor/icon-512x512.png'
];

const MAINTENANCE_STATIC_ASSETS = [
  '/maintenance-team',
  '/icons/maintenance/icon-96x96.png',
  '/icons/maintenance/icon-144x144.png',
  '/icons/maintenance/icon-192x192.png',
  '/icons/maintenance/icon-512x512.png'
];

const TENANT_STATIC_ASSETS = [
  '/tenant',
  '/icons/tenant/icon-96x96.png',
  '/icons/tenant/icon-144x144.png',
  '/icons/tenant/icon-192x192.png',
  '/icons/tenant/icon-512x512.png'
];

// Common static assets
const COMMON_STATIC_ASSETS = [
  '/manifest.json',
  '/src/main.tsx',
  '/src/App.tsx'
];

// API endpoints to cache
const CACHE_API_ENDPOINTS = [
  '/api/vendor/jobs',
  '/api/vendor/time-tracking',
  '/api/vendor/profile',
  '/api/maintenance/orders',
  '/api/maintenance/inventory'
];

// Install event - cache static assets for both apps
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...');
  
  event.waitUntil(
    Promise.all([
      // Cache vendor-specific assets
      caches.open(VENDOR_CACHE_NAME).then((cache) => {
        console.log('Service Worker: Caching VendorShield assets');
        return cache.addAll([...VENDOR_STATIC_ASSETS, ...COMMON_STATIC_ASSETS]);
      }),
      // Cache maintenance-specific assets
      caches.open(MAINTENANCE_CACHE_NAME).then((cache) => {
        console.log('Service Worker: Caching MaintShield assets');
        return cache.addAll([...MAINTENANCE_STATIC_ASSETS, ...COMMON_STATIC_ASSETS]);
      }),
      // Cache tenant-specific assets
      caches.open(TENANT_CACHE_NAME).then((cache) => {
        console.log('Service Worker: Caching Tenant assets');
        return cache.addAll([...TENANT_STATIC_ASSETS, ...COMMON_STATIC_ASSETS]);
      }),
      // Cache common static assets
      caches.open(STATIC_CACHE_NAME).then((cache) => {
        console.log('Service Worker: Caching common static assets');
        return cache.addAll(COMMON_STATIC_ASSETS);
      })
    ]).catch((error) => {
      console.error('Service Worker: Error caching assets', error);
    })
  );

  // Skip waiting to activate immediately
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...');
  
  const cacheWhitelist = [
    VENDOR_CACHE_NAME,
    MAINTENANCE_CACHE_NAME,
    TENANT_CACHE_NAME,
    STATIC_CACHE_NAME,
    DYNAMIC_CACHE_NAME
  ];
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (!cacheWhitelist.includes(cacheName)) {
              console.log('Service Worker: Deleting old cache', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
  );

  // Take control of all pages
  self.clients.claim();
});

// Fetch event - serve from cache when offline, implement caching strategies
self.addEventListener('fetch', (event) => {
  const { request } = event;
  
  // Skip browser extension requests
  if (request.url.startsWith('chrome-extension://') ||
      request.url.startsWith('safari-web-extension://') ||
      request.url.startsWith('moz-extension://')) {
    return;
  }
  
  const url = new URL(request.url);

  // Handle API requests with network-first strategy
  if (url.pathname.startsWith('/api/') || url.hostname === 'laxdoiwbzbisdozgmytu.supabase.co') {
    event.respondWith(
      networkFirstStrategy(request)
    );
    return;
  }

  // Handle static assets with cache-first strategy
  if (request.destination === 'image' || 
      request.destination === 'script' || 
      request.destination === 'style' ||
      request.url.includes('/icons/')) {
    event.respondWith(
      cacheFirstStrategy(request)
    );
    return;
  }

  // Handle navigation requests with network-first, fallback to offline page
  if (request.mode === 'navigate') {
    event.respondWith(
      navigationStrategy(request)
    );
    return;
  }

  // Default: try network first, fallback to cache
  event.respondWith(
    networkFirstStrategy(request)
  );
});

// Network-first strategy: try network, fallback to cache
async function networkFirstStrategy(request) {
  try {
    const networkResponse = await fetch(request);
    
    // Cache successful responses (only http/https requests)
    if (networkResponse.ok && request.url.startsWith('http')) {
      const cache = await caches.open(DYNAMIC_CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.log('Service Worker: Network failed, trying cache', request.url);
    
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Return offline fallback for API requests
    if (request.url.includes('/api/')) {
      return new Response(
        JSON.stringify({ 
          error: 'Offline', 
          message: 'Network unavailable. Using cached data when available.' 
        }),
        {
          status: 503,
          statusText: 'Service Unavailable',
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }
    
    throw error;
  }
}

// Cache-first strategy: try cache, fallback to network
async function cacheFirstStrategy(request) {
  const cachedResponse = await caches.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }
  
  try {
    const networkResponse = await fetch(request);
    
    // Only cache http/https requests
    if (networkResponse.ok && request.url.startsWith('http')) {
      const cache = await caches.open(STATIC_CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.error('Service Worker: Failed to fetch', request.url, error);
    throw error;
  }
}

// Navigation strategy: network-first with offline fallback
async function navigationStrategy(request) {
  try {
    const networkResponse = await fetch(request);
    return networkResponse;
  } catch (error) {
    console.log('Service Worker: Navigation offline, serving app shell');
    
    // Try to serve the appropriate app shell from cache based on URL
    let appShell = '/vendor-tech';
    if (request.url.includes('/tenant')) {
      appShell = '/tenant';
    } else if (request.url.includes('/maintenance')) {
      appShell = '/maintenance-team';
    }
    
    const cachedResponse = await caches.match(appShell);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Return a basic offline page
    return new Response(
      `<!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>VendorShield Pro - Offline</title>
          <style>
            body {
              font-family: system-ui, -apple-system, sans-serif;
              margin: 0;
              padding: 2rem;
              background: linear-gradient(135deg, #E62727, #000);
              color: white;
              min-height: 100vh;
              display: flex;
              align-items: center;
              justify-content: center;
              text-align: center;
            }
            .offline-container {
              max-width: 400px;
            }
            .offline-icon {
              font-size: 4rem;
              margin-bottom: 1rem;
            }
            .retry-btn {
              background: white;
              color: #E62727;
              border: none;
              padding: 1rem 2rem;
              border-radius: 0.5rem;
              font-weight: bold;
              cursor: pointer;
              margin-top: 1rem;
            }
          </style>
        </head>
        <body>
          <div class="offline-container">
            <div class="offline-icon">📱</div>
            <h1>VendorShield Pro</h1>
            <h2>You're Offline</h2>
            <p>Check your internet connection and try again.</p>
            <button class="retry-btn" onclick="window.location.reload()">
              Try Again
            </button>
          </div>
        </body>
      </html>`,
      {
        headers: { 'Content-Type': 'text/html' }
      }
    );
  }
}

// Background sync for job updates when back online
self.addEventListener('sync', (event) => {
  console.log('Service Worker: Background sync triggered', event.tag);
  
  if (event.tag === 'job-sync') {
    event.waitUntil(syncJobs());
  }
  
  if (event.tag === 'time-sync') {
    event.waitUntil(syncTimeTracking());
  }
});

// Push notification handling
self.addEventListener('push', (event) => {
  console.log('Service Worker: Push notification received', event);
  
  let notificationData = {
    title: 'VendorShield Pro',
    body: 'You have a new notification',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    tag: 'vendorshield-notification',
    requireInteraction: false,
    actions: [
      {
        action: 'view',
        title: 'View',
        icon: '/icons/view-action.png'
      },
      {
        action: 'dismiss',
        title: 'Dismiss',
        icon: '/icons/dismiss-action.png'
      }
    ]
  };

  if (event.data) {
    try {
      const data = event.data.json();
      notificationData = { ...notificationData, ...data };
    } catch (error) {
      console.error('Service Worker: Error parsing push data', error);
    }
  }

  event.waitUntil(
    self.registration.showNotification(notificationData.title, notificationData)
  );
});

// Notification click handling
self.addEventListener('notificationclick', (event) => {
  console.log('Service Worker: Notification clicked', event);
  
  event.notification.close();
  
  const action = event.action;
  const notificationData = event.notification.data || {};
  
  if (action === 'view' || !action) {
    // Open the app and navigate to relevant section
    event.waitUntil(
      clients.matchAll({ type: 'window', includeUncontrolled: true })
        .then((clientList) => {
          // If app is already open, focus it
          for (const client of clientList) {
            if (client.url.includes('vendor-tech') && 'focus' in client) {
              return client.focus();
            }
          }
          
          // Open new window/tab
          if (clients.openWindow) {
            const targetUrl = notificationData.url || '/vendor-tech';
            return clients.openWindow(targetUrl);
          }
        })
    );
  }
});

// Sync job data when back online
async function syncJobs() {
  try {
    console.log('Service Worker: Syncing jobs...');
    
    // Get pending job updates from IndexedDB
    const pendingUpdates = await getPendingJobUpdates();
    
    for (const update of pendingUpdates) {
      try {
        const response = await fetch('/api/vendor/jobs/sync', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(update)
        });
        
        if (response.ok) {
          await removePendingJobUpdate(update.id);
          console.log('Service Worker: Job update synced', update.id);
        }
      } catch (error) {
        console.error('Service Worker: Failed to sync job update', error);
      }
    }
  } catch (error) {
    console.error('Service Worker: Error syncing jobs', error);
  }
}

// Sync time tracking data when back online
async function syncTimeTracking() {
  try {
    console.log('Service Worker: Syncing time tracking...');
    
    // Implementation for syncing time tracking data
    // This would integrate with the existing time tracking system
  } catch (error) {
    console.error('Service Worker: Error syncing time tracking', error);
  }
}

// IndexedDB helpers for offline data storage
async function getPendingJobUpdates() {
  // Implementation would use IndexedDB to retrieve pending updates
  return [];
}

async function removePendingJobUpdate(id) {
  // Implementation would remove synced update from IndexedDB
  console.log('Removing pending update:', id);
}

// Message handling for communication with main app
self.addEventListener('message', (event) => {
  console.log('Service Worker: Message received', event.data);
  
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_NAME });
  }
});

console.log('Service Worker: Script loaded successfully');