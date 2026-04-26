/**
 * OfflineIndicator – enhanced
 *
 * Listens to navigator.onLine events and shows a top banner while offline.
 * Also exposes a floating status button with sync details panel.
 * Preserves the existing useOffline / useServiceWorker hook contract.
 */

"use client";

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

// ─── helpers ──────────────────────────────────────────────────────────────────
function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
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

// ─── Component ────────────────────────────────────────────────────────────────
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

  const [mounted, setMounted] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [showUpdateBanner, setShowUpdateBanner] = useState(true);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <>
      {/* ── Offline / Syncing top banner ── */}
      <div
        aria-live="polite"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          !isOnline || isSyncing ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {!isOnline && (
          <div className="bg-orange-500 dark:bg-orange-600 text-white px-4 py-2.5 flex items-center justify-between text-sm shadow-md">
            <div className="flex items-center gap-2">
              <WifiOff className="h-4 w-4 flex-shrink-0" />
              <span className="font-medium">You&apos;re offline</span>
              {pendingItems > 0 && (
                <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">
                  {pendingItems} pending
                </span>
              )}
            </div>
            <span className="text-xs opacity-80 hidden sm:block">
              Progress saved locally — will sync when reconnected
            </span>
          </div>
        )}

        {isOnline && isSyncing && (
          <div className="bg-indigo-600 text-white px-4 py-2 flex items-center gap-2 text-sm">
            <RefreshCw className="h-4 w-4 animate-spin" />
            <span>Syncing your progress…</span>
          </div>
        )}
      </div>

      {/* ── Update available toast ── */}
      {updateAvailable && showUpdateBanner && (
        <div
          role="alert"
          className="fixed bottom-4 right-4 z-50 bg-indigo-700 text-white rounded-2xl shadow-2xl p-4 max-w-sm flex items-start gap-3"
        >
          <Download className="h-5 w-5 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="font-semibold text-sm">Update Available</p>
            <p className="text-xs opacity-80 mt-0.5">
              A new version of Tigray Tutor is ready.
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
            onClick={() => setShowUpdateBanner(false)}
            className="text-white/60 hover:text-white transition flex-shrink-0"
            aria-label="Dismiss update banner"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* ── Floating status button ── */}
      <button
        onClick={() => setShowPanel((p) => !p)}
        className={`fixed bottom-5 left-4 z-40 h-10 w-10 rounded-full shadow-lg transition-all duration-200 flex items-center justify-center ${
          isOnline
            ? "bg-green-500 hover:bg-green-600"
            : "bg-orange-500 hover:bg-orange-600 animate-pulse"
        } text-white`}
        aria-label={isOnline ? "Online — click for details" : "Offline — click for details"}
        aria-expanded={showPanel}
      >
        {isOnline ? <Wifi className="h-5 w-5" /> : <WifiOff className="h-5 w-5" />}
      </button>

      {/* ── Details panel ── */}
      {showPanel && (
        <>
          {/* backdrop */}
          <div
            className="fixed inset-0 z-30"
            onClick={() => setShowPanel(false)}
            aria-hidden
          />

          <div
            role="dialog"
            aria-label="Connection details"
            className="fixed bottom-20 left-4 z-40 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 p-5 w-72 space-y-4 text-sm"
          >
            {/* Status */}
            <div>
              <p className="font-semibold text-gray-900 dark:text-white mb-2">
                Connection
              </p>
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isOnline ? "bg-green-500" : "bg-orange-500"
                  }`}
                />
                <span className="text-gray-700 dark:text-gray-300">
                  {isOnline ? "Online" : "Offline"}
                </span>
              </div>
            </div>

            {/* Pending */}
            {pendingItems > 0 && (
              <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Pending sync</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {pendingItems} item{pendingItems !== 1 ? "s" : ""}
                </span>
              </div>
            )}

            {/* Last sync */}
            <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">Last sync</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {formatLastSync(lastSyncTime)}
              </span>
            </div>

            {/* Storage */}
            <div className="pt-3 border-t border-gray-100 dark:border-gray-800">
              <div className="flex justify-between mb-1.5">
                <span className="text-gray-500 dark:text-gray-400">Storage used</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatBytes(storageUsage.usage)}
                </span>
              </div>
              <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all"
                  style={{ width: `${Math.min(storageUsage.percentage, 100)}%` }}
                />
              </div>
              {storageUsage.percentage > 80 && (
                <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 mt-2 text-xs">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Storage nearly full — clear old downloads
                </div>
              )}
            </div>

            {/* Sync now */}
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
                    Syncing…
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
        </>
      )}
    </>
  );
}
