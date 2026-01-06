/**
 * OfflineIndicator Component
 *
 * Displays connection status and sync information to users
 */

"use client";

import { useOffline, useServiceWorker } from "@/hooks/useOffline";
import { Wifi, WifiOff, RefreshCw, Download, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export function OfflineIndicator() {
  const {
    isOnline,
    isSyncing,
    lastSyncTime,
    pendingItems,
    syncNow,
    storageUsage,
  } = useOffline();
  const { updateAvailable, updateServiceWorker } = useServiceWorker();
  const [showDetails, setShowDetails] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render anything until mounted to avoid hydration mismatch
  if (!mounted) {
    return null;
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const formatLastSync = (timestamp: number | null) => {
    if (!timestamp) return "Never";
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <>
      {/* Connection Status Bar */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 transition-all ${
          isOnline
            ? "bg-green-500/10 dark:bg-green-500/20"
            : "bg-orange-500/90 dark:bg-orange-600/90"
        }`}
      >
        {!isOnline && (
          <div className="container mx-auto px-4 py-2 flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <WifiOff className="h-4 w-4" />
              <span className="text-sm font-medium">You're offline</span>
              {pendingItems > 0 && (
                <span className="text-xs bg-white/20 px-2 py-1 rounded">
                  {pendingItems} pending
                </span>
              )}
            </div>
            <span className="text-xs">Your work is being saved locally</span>
          </div>
        )}

        {isOnline && isSyncing && (
          <div className="container mx-auto px-4 py-2 flex items-center gap-2 text-green-700 dark:text-green-300">
            <RefreshCw className="h-4 w-4 animate-spin" />
            <span className="text-sm">Syncing...</span>
          </div>
        )}
      </div>

      {/* Update Available Banner */}
      {updateAvailable && (
        <div className="fixed bottom-4 right-4 z-50 bg-indigo-600 text-white p-4 rounded-lg shadow-lg max-w-sm">
          <div className="flex items-start gap-3">
            <Download className="h-5 w-5 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-semibold">Update Available</h4>
              <p className="text-sm mt-1 opacity-90">
                A new version of Tigray Tutor is ready to install.
              </p>
              <Button
                onClick={updateServiceWorker}
                size="sm"
                variant="secondary"
                className="mt-3"
              >
                Update Now
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Status Button */}
      <button
        onClick={() => setShowDetails(!showDetails)}
        className={`fixed bottom-4 left-4 z-40 p-3 rounded-full shadow-lg transition-all ${
          isOnline
            ? "bg-green-500 hover:bg-green-600"
            : "bg-orange-500 hover:bg-orange-600"
        } text-white`}
        aria-label="Connection status"
      >
        {isOnline ? (
          <Wifi className="h-5 w-5" />
        ) : (
          <WifiOff className="h-5 w-5" />
        )}
      </button>

      {/* Details Panel */}
      {showDetails && (
        <div className="fixed bottom-20 left-4 z-40 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 w-80 border border-gray-200 dark:border-gray-700">
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Connection Status
              </h4>
              <div className="flex items-center gap-2 text-sm">
                {isOnline ? (
                  <>
                    <div className="h-2 w-2 bg-green-500 rounded-full" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Online
                    </span>
                  </>
                ) : (
                  <>
                    <div className="h-2 w-2 bg-orange-500 rounded-full" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Offline
                    </span>
                  </>
                )}
              </div>
            </div>

            {pendingItems > 0 && (
              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Pending items
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {pendingItems}
                  </span>
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Last sync
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatLastSync(lastSyncTime)}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
              <div className="text-sm mb-2">
                <span className="text-gray-600 dark:text-gray-400">
                  Storage used
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full transition-all"
                    style={{
                      width: `${Math.min(storageUsage.percentage, 100)}%`,
                    }}
                  />
                </div>
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {formatBytes(storageUsage.usage)}
                </span>
              </div>
            </div>

            {isOnline && (
              <Button
                onClick={() => syncNow()}
                disabled={isSyncing}
                size="sm"
                className="w-full"
              >
                {isSyncing ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Syncing...
                  </>
                ) : (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Sync Now
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
