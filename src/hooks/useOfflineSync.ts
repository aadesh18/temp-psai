import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';

interface OfflineData {
  id: string;
  type: 'job_update' | 'time_entry' | 'photo_upload' | 'note_creation';
  data: any;
  timestamp: number;
  userId: string;
  synced: boolean;
}

interface OfflineSyncHook {
  isOnline: boolean;
  pendingSync: number;
  addOfflineData: (type: OfflineData['type'], data: any) => Promise<void>;
  forceSyncAll: () => Promise<void>;
  clearSyncedData: () => Promise<void>;
  getOfflineData: (type?: OfflineData['type']) => Promise<OfflineData[]>;
}

export const useOfflineSync = (): OfflineSyncHook => {
  const { user } = useAuth();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [pendingSync, setPendingSync] = useState(0);
  const [dbInstance, setDbInstance] = useState<IDBDatabase | null>(null);

  // Initialize IndexedDB for offline storage
  useEffect(() => {
    const initDB = async () => {
      if (!('indexedDB' in window)) {
        console.warn('IndexedDB not supported');
        return;
      }

      try {
        const db = await openDB();
        setDbInstance(db);
        
        // Count pending sync items
        const count = await countPendingSyncItems(db);
        setPendingSync(count);
      } catch (error) {
        console.error('Error initializing offline storage:', error);
      }
    };

    initDB();
  }, []);

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      // Automatically sync when coming back online
      if (dbInstance) {
        syncPendingData();
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [dbInstance]);

  // Background sync when service worker sends sync event
  useEffect(() => {
    const handleSyncEvent = (event: MessageEvent) => {
      if (event.data?.type === 'BACKGROUND_SYNC') {
        syncPendingData();
      }
    };

    navigator.serviceWorker?.addEventListener('message', handleSyncEvent);
    
    return () => {
      navigator.serviceWorker?.removeEventListener('message', handleSyncEvent);
    };
  }, []);

  const openDB = (): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('VendorShieldOfflineDB', 1);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        
        if (!db.objectStoreNames.contains('offlineData')) {
          const store = db.createObjectStore('offlineData', { keyPath: 'id' });
          store.createIndex('type', 'type', { unique: false });
          store.createIndex('userId', 'userId', { unique: false });
          store.createIndex('synced', 'synced', { unique: false });
          store.createIndex('timestamp', 'timestamp', { unique: false });
        }
      };
    });
  };

  const countPendingSyncItems = async (db: IDBDatabase): Promise<number> => {
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(['offlineData'], 'readonly');
      const store = transaction.objectStore('offlineData');
      const index = store.index('synced');
      const request = index.count(IDBKeyRange.only(false)); // Count unsynced items

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  };

  const addOfflineData = async (type: OfflineData['type'], data: any): Promise<void> => {
    if (!dbInstance || !user?.id) return;

    const offlineItem: OfflineData = {
      id: `${type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type,
      data,
      timestamp: Date.now(),
      userId: user.id,
      synced: false
    };

    return new Promise((resolve, reject) => {
      const transaction = dbInstance.transaction(['offlineData'], 'readwrite');
      const store = transaction.objectStore('offlineData');
      const request = store.add(offlineItem);

      request.onsuccess = () => {
        setPendingSync(prev => prev + 1);
        resolve();
        
        // Try to sync immediately if online
        if (isOnline) {
          syncPendingData();
        }
      };
      request.onerror = () => reject(request.error);
    });
  };

  const getOfflineData = async (type?: OfflineData['type']): Promise<OfflineData[]> => {
    if (!dbInstance) return [];

    return new Promise((resolve, reject) => {
      const transaction = dbInstance.transaction(['offlineData'], 'readonly');
      const store = transaction.objectStore('offlineData');
      
      let request: IDBRequest;
      
      if (type) {
        const index = store.index('type');
        request = index.getAll(type);
      } else {
        request = store.getAll();
      }

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  };

  const syncPendingData = async (): Promise<void> => {
    if (!dbInstance || !isOnline) return;

    try {
      const pendingItems = await getUnyncedData();
      
      for (const item of pendingItems) {
        try {
          await syncDataItem(item);
          await markAsSynced(item.id);
          setPendingSync(prev => Math.max(0, prev - 1));
        } catch (error) {
          console.error('Error syncing item:', item.id, error);
          // Continue with other items even if one fails
        }
      }
    } catch (error) {
      console.error('Error during sync process:', error);
    }
  };

  const getUnyncedData = async (): Promise<OfflineData[]> => {
    if (!dbInstance) return [];

    return new Promise((resolve, reject) => {
      const transaction = dbInstance.transaction(['offlineData'], 'readonly');
      const store = transaction.objectStore('offlineData');
      const index = store.index('synced');
      const request = index.getAll(IDBKeyRange.only(false)); // Get unsynced items

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  };

  const syncDataItem = async (item: OfflineData): Promise<void> => {
    const syncEndpoints = {
      job_update: '/api/vendor/jobs/sync',
      time_entry: '/api/vendor/time-tracking/sync',
      photo_upload: '/api/vendor/photos/sync',
      note_creation: '/api/vendor/notes/sync'
    };

    const endpoint = syncEndpoints[item.type];
    if (!endpoint) {
      throw new Error(`No sync endpoint for type: ${item.type}`);
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        offlineId: item.id,
        timestamp: item.timestamp,
        ...item.data
      })
    });

    if (!response.ok) {
      throw new Error(`Sync failed for ${item.type}: ${response.statusText}`);
    }
  };

  const markAsSynced = async (itemId: string): Promise<void> => {
    if (!dbInstance) return;

    return new Promise((resolve, reject) => {
      const transaction = dbInstance.transaction(['offlineData'], 'readwrite');
      const store = transaction.objectStore('offlineData');
      const request = store.get(itemId);

      request.onsuccess = () => {
        const item = request.result;
        if (item) {
          item.synced = true;
          const updateRequest = store.put(item);
          updateRequest.onsuccess = () => resolve();
          updateRequest.onerror = () => reject(updateRequest.error);
        } else {
          resolve(); // Item not found, consider it synced
        }
      };
      request.onerror = () => reject(request.error);
    });
  };

  const forceSyncAll = async (): Promise<void> => {
    await syncPendingData();
  };

  const clearSyncedData = async (): Promise<void> => {
    if (!dbInstance) return;

    return new Promise((resolve, reject) => {
      const transaction = dbInstance.transaction(['offlineData'], 'readwrite');
      const store = transaction.objectStore('offlineData');
      const index = store.index('synced');
      const request = index.openCursor(IDBKeyRange.only(true)); // Get synced items

      request.onsuccess = (event) => {
        const cursor = (event.target as IDBRequest).result;
        if (cursor) {
          cursor.delete();
          cursor.continue();
        } else {
          resolve();
        }
      };
      request.onerror = () => reject(request.error);
    });
  };

  return {
    isOnline,
    pendingSync,
    addOfflineData,
    forceSyncAll,
    clearSyncedData,
    getOfflineData
  };
};