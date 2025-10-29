import { useState, useCallback, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface PendingRequest {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: string;
  timestamp: number;
  tenant_profile_id: string;
  property_id: string;
  unit_number: string;
}

const DB_NAME = 'tenant_offline_db';
const STORE_NAME = 'pending_requests';
const DB_VERSION = 1;

export const useOfflineRequestSync = (tenantProfile: any) => {
  const [pendingCount, setPendingCount] = useState(0);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Initialize IndexedDB
  const openDB = useCallback((): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
    });
  }, []);

  // Save request to IndexedDB
  const saveOfflineRequest = useCallback(async (requestData: Omit<PendingRequest, 'id' | 'timestamp'>) => {
    try {
      const db = await openDB();
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      const pendingRequest: PendingRequest = {
        ...requestData,
        id: crypto.randomUUID(),
        timestamp: Date.now()
      };

      store.add(pendingRequest);

      await new Promise((resolve, reject) => {
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
      });

      updatePendingCount();
      toast.info('Request saved offline. Will sync when connection is restored.');
      return true;
    } catch (error) {
      console.error('Error saving offline request:', error);
      toast.error('Failed to save request offline');
      return false;
    }
  }, [openDB]);

  // Get all pending requests
  const getPendingRequests = useCallback(async (): Promise<PendingRequest[]> => {
    try {
      const db = await openDB();
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();

      return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    } catch (error) {
      console.error('Error getting pending requests:', error);
      return [];
    }
  }, [openDB]);

  // Delete request from IndexedDB
  const deletePendingRequest = useCallback(async (id: string) => {
    try {
      const db = await openDB();
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      store.delete(id);

      await new Promise((resolve, reject) => {
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
      });

      updatePendingCount();
    } catch (error) {
      console.error('Error deleting pending request:', error);
    }
  }, [openDB]);

  // Sync pending requests to server
  const syncPendingRequests = useCallback(async () => {
    if (!navigator.onLine || !tenantProfile) return;

    const pendingRequests = await getPendingRequests();
    
    if (pendingRequests.length === 0) return;

    console.log('Syncing', pendingRequests.length, 'pending requests...');
    let successCount = 0;

    for (const request of pendingRequests) {
      try {
        const { data: user } = await supabase.auth.getUser();

        const { error } = await supabase
          .from('maintenance_requests')
          .insert({
            tenant_profile_id: request.tenant_profile_id,
            property_id: request.property_id,
            unit_number: request.unit_number,
            title: request.title,
            description: request.description,
            type: request.category as any,
            category: request.category as any,
            priority: request.priority as any,
            status: 'pending' as any,
            requested_by: user.user?.id || null,
            client_type: 'propertyshield',
            request_source: 'tenant_app'
          });

        if (!error) {
          await deletePendingRequest(request.id);
          successCount++;
        }
      } catch (error) {
        console.error('Error syncing request:', error);
      }
    }

    if (successCount > 0) {
      toast.success(`${successCount} offline request${successCount > 1 ? 's' : ''} synced successfully!`);
    }
  }, [tenantProfile, getPendingRequests, deletePendingRequest]);

  // Update pending count badge
  const updatePendingCount = useCallback(async () => {
    const pending = await getPendingRequests();
    setPendingCount(pending.length);
  }, [getPendingRequests]);

  // Handle online/offline events
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast.success('Connection restored! Syncing offline requests...');
      syncPendingRequests();
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast.warning('You are offline. Requests will be saved locally and synced when connection is restored.');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Initial sync check
    if (navigator.onLine) {
      syncPendingRequests();
    }

    // Update pending count on mount
    updatePendingCount();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [syncPendingRequests, updatePendingCount]);

  return {
    isOnline,
    pendingCount,
    saveOfflineRequest,
    getPendingRequests,
    syncPendingRequests
  };
};
