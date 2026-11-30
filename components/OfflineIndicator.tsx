"use client";

/**
 * OfflineIndicator – enhanced
 *
 * Listens to navigator.onLine events and shows a status banner.
 * Preserves the existing useOffline / useServiceWorker hook contract.
 */

import React, { useState, useEffect } from "react";
import {
  WifiOff,
  Wifi,
  RefreshCw,
  Download,
  AlertCircle,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOffline, useServiceWorker } from "@/hooks/useOffline";

// ─── Helpers ───────────────────────────────────────────────────────────────────
function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"] as const;
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${Math.round((bytes / Math.pow(k, i)) * 100) / 100} ${sizes[i]}`;
}

function formatLastSync(ts: number | null): string {
  if (!ts) return "Never";
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60_000);
  if (m < 1) return "Just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

// ─── Component ─────────────────────────────────────────────────────────────────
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

  const [mounted, setMounted]           = useState(false);
  const [showPanel, setShowPanel]       = useState(false);
  const [dismissUpdate, setDismissUpdate] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const showBanner = !isOnline || isSyncing;

  return (
    <>
      {/* ── Top status banner (sits at z-50, above Navbar at z-40) ── */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        aria-label={isOnline ? "Connection status: online" : "Connection status: offline"}
        className={`fixed left-0 right-0 z-50 transition-transform duration-300 ${
          showBanner ? "translate-y-0" : "-translate-y-full"
        } ${!isOnline ? "top-0" : "top-16"}`}
        // When offline, overlay at very top. When syncing (still online), show below navbar.
      >
        {!isOnline && (
          <div className="bg-orange-500 dark:bg-orange-600 text-white px-4 py-2 flex items-center justify-between text-sm shadow-md">
            <div className="flex items-center gap-2">
              <WifiOff className="h-4 w-4 flex-shrink-0" />
              <span className="font-semibold">You&apos;re offline</span>
              {pendingItems > 0 && (
                <span className="bg-white/25 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                  {pendingItems} pending
                </span>
              )}
            </div>
            <span className="text-xs opacity-80 hidden sm:block">
              Progress is saved locally — syncs when you reconnect
            </span>
          </div>
        )}

        {isOnline && isSyncing && (
          <div className="bg-emerald-600 text-white px-4 py-2 flex items-center gap-2 text-sm">
            <RefreshCw className="h-4 w-4 animate-spin flex-shrink-0" />
            <span>Syncing your progress…</span>
          </div>
        )}
      </div>

      {/* ── Update-available toast ── */}
      {updateAvailable && !dismissUpdate && (
        <div
          role="alert"
          className="fixed bottom-20 right-4 z-50 bg-emerald-700 text-white rounded-2xl shadow-2xl p-4 max-w-xs flex items-start gap-3"
        >
          <Download className="h-5 w-5 mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm">Update Available</p>
            <p className="text-xs opacity-80 mt-0.5 leading-relaxed">
              A new version of Tigray Tutor is ready to install.
            </p>
            <Button
              onClick={updateServiceWorker}
              size="sm"
              variant="secondary"
              className="mt-2 text-xs"
            >
              Update Now
            </Button>
          </div>
          <button
            onClick={() => setDismissUpdate(true)}
            aria-label="Dismiss update notification"
            className="text-white/60 hover:text-white transition flex-shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* ── Floating status button ── */}
      <button
        onClick={() => setShowPanel((p) => !p)}
        aria-label={isOnline ? "Online – click for sync details" : "Offline – click for details"}
        aria-expanded={showPanel}
        aria-controls="offline-panel"
        className={`fixed bottom-5 left-4 z-40 h-10 w-10 rounded-full shadow-lg flex items-center justify-center text-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
          isOnline
            ? "bg-green-500 hover:bg-green-600 focus-visible:ring-green-500"
            : "bg-orange-500 hover:bg-orange-600 focus-visible:ring-orange-500 animate-pulse"
        }`}
      >
        {isOnline ? <Wifi className="h-5 w-5" /> : <WifiOff className="h-5 w-5" />}
      </button>

      {/* ── Details panel ── */}
      {showPanel && (
        <>
          {/* Invisible backdrop to catch outside clicks */}
          <div
            className="fixed inset-0 z-30"
            onClick={() => setShowPanel(false)}
            aria-hidden
          />
          <div
            id="offline-panel"
            role="dialog"
            aria-label="Connection details"
            className="fixed bottom-20 left-4 z-40 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 p-5 w-72 space-y-4 text-sm"
          >
            {/* Status row */}
            <div>
              <p className="font-semibold text-gray-900 dark:text-white mb-2 text-sm">
                Connection Status
              </p>
              <div className="flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full flex-shrink-0 ${
                    isOnline ? "bg-green-500" : "bg-orange-500"
                  }`}
                />
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  {isOnline ? "Online" : "Offline"}
                </span>
              </div>
            </div>

            {/* Pending sync */}
            {pendingItems > 0 && (
              <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center">
                <span className="text-gray-500 dark:text-gray-400">Pending sync</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {pendingItems} item{pendingItems !== 1 ? "s" : ""}
                </span>
              </div>
            )}

            {/* Last sync */}
            <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center">
              <span className="text-gray-500 dark:text-gray-400">Last synced</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {formatLastSync(lastSyncTime)}
              </span>
            </div>

            {/* Storage bar */}
            <div className="pt-3 border-t border-gray-100 dark:border-gray-800">
              <div className="flex justify-between mb-1.5">
                <span className="text-gray-500 dark:text-gray-400">Storage used</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {formatBytes(storageUsage.usage)}
                </span>
              </div>
              <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    storageUsage.percentage > 80 ? "bg-amber-500" : "bg-emerald-600"
                  }`}
                  style={{ width: `${Math.min(storageUsage.percentage, 100)}%` }}
                />
              </div>
              {storageUsage.percentage > 80 && (
                <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 mt-2 text-xs">
                  <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                  Storage nearly full — clear old downloads in Settings
                </div>
              )}
            </div>

            {/* Sync now button */}
            {isOnline && (
              <Button
                onClick={() => syncNow()}
                disabled={isSyncing}
                size="sm"
                className="w-full"
              >
                {isSyncing ? (
                  <><RefreshCw className="h-4 w-4 mr-2 animate-spin" />Syncing…</>
                ) : (
                  <><RefreshCw className="h-4 w-4 mr-2" />Sync Now</>
                )}
              </Button>
            )}
          </div>
        </>
      )}
    </>
  );
}
