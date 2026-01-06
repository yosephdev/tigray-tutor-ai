/**
 * useOffline Hook
 *
 * React hook for managing offline state and sync status
 * Features:
 * - Online/offline detection
 * - Sync status tracking
 * - Service worker communication
 * - Storage stats monitoring
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { offlineStorage } from "@/lib/offline-storage";

interface OfflineState {
  isOnline: boolean;
  isSyncing: boolean;
  lastSyncTime: number | null;
  pendingItems: number;
  storageUsage: {
    usage: number;
    quota: number;
    percentage: number;
  };
}

interface UseOfflineReturn extends OfflineState {
  syncNow: () => Promise<void>;
  clearCache: () => Promise<void>;
  refreshStats: () => Promise<void>;
}

export function useOffline(): UseOfflineReturn {
  // Always start with consistent values for SSR
  const [state, setState] = useState<OfflineState>({
    isOnline: true,
    isSyncing: false,
    lastSyncTime: null,
    pendingItems: 0,
    storageUsage: { usage: 0, quota: 0, percentage: 0 },
  });

  // Set actual online status after mount
  useEffect(() => {
    setState((prev) => ({ ...prev, isOnline: navigator.onLine }));
  }, []);

  // Handle online/offline events
  useEffect(() => {
    const handleOnline = () => {
      setState((prev) => ({ ...prev, isOnline: true }));
      // Auto-sync when coming back online
      syncNow();
    };

    const handleOffline = () => {
      setState((prev) => ({ ...prev, isOnline: false }));
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Listen to service worker messages
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.addEventListener("message", (event) => {
        if (event.data.type === "SYNC_COMPLETED") {
          setState((prev) => ({
            ...prev,
            isSyncing: false,
            lastSyncTime: Date.now(),
            pendingItems: 0,
          }));
        } else if (event.data.type === "NEW_CONTENT_AVAILABLE") {
          // Notify user of new content
          console.log("New content available for offline use");
        }
      });
    }
  }, []);

  // Refresh storage stats periodically
  useEffect(() => {
    refreshStats();
    const interval = setInterval(refreshStats, 60000); // Every minute
    return () => clearInterval(interval);
  }, []);

  const syncNow = useCallback(async () => {
    if (!state.isOnline) {
      console.log("Cannot sync while offline");
      return;
    }

    setState((prev) => ({ ...prev, isSyncing: true }));

    try {
      await offlineStorage.syncWhenOnline();
      setState((prev) => ({
        ...prev,
        isSyncing: false,
        lastSyncTime: Date.now(),
        pendingItems: 0,
      }));
    } catch (error) {
      console.error("Sync failed:", error);
      setState((prev) => ({ ...prev, isSyncing: false }));
      throw error;
    }
  }, [state.isOnline]);

  const clearCache = useCallback(async () => {
    try {
      await offlineStorage.clearCache();
      await refreshStats();
    } catch (error) {
      console.error("Failed to clear cache:", error);
      throw error;
    }
  }, []);

  const refreshStats = useCallback(async () => {
    try {
      const storageUsage = await offlineStorage.getStorageStats();
      setState((prev) => ({ ...prev, storageUsage }));
    } catch (error) {
      console.error("Failed to get storage stats:", error);
    }
  }, []);

  return {
    ...state,
    syncNow,
    clearCache,
    refreshStats,
  };
}

/**
 * useServiceWorker Hook
 *
 * Manages service worker registration and updates
 */
export function useServiceWorker() {
  const [registration, setRegistration] =
    useState<ServiceWorkerRegistration | null>(null);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.ready.then((reg) => {
        setRegistration(reg);
      });

      // Check for updates
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        window.location.reload();
      });

      // Listen for waiting worker
      navigator.serviceWorker.getRegistration().then((reg) => {
        if (reg?.waiting) {
          setUpdateAvailable(true);
        }
      });
    }
  }, []);

  const updateServiceWorker = useCallback(() => {
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: "SKIP_WAITING" });
      setInstalling(true);
    }
  }, [registration]);

  const requestNotificationPermission = useCallback(async () => {
    if ("Notification" in window && registration) {
      const permission = await Notification.requestPermission();
      return permission === "granted";
    }
    return false;
  }, [registration]);

  const subscribeToPushNotifications = useCallback(
    async (vapidPublicKey: string) => {
      if (!registration) return null;

      try {
        const subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(
            vapidPublicKey
          ) as BufferSource,
        });
        return subscription;
      } catch (error) {
        console.error("Failed to subscribe to push notifications:", error);
        return null;
      }
    },
    [registration]
  );

  return {
    registration,
    updateAvailable,
    installing,
    updateServiceWorker,
    requestNotificationPermission,
    subscribeToPushNotifications,
  };
}

// Helper function for push notifications
function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding)
    .replace(/\-/g, "+")
    .replace(/_/g, "/");

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}
