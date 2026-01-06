/**
 * Custom Service Worker for Tigray Tutor
 *
 * Advanced features:
 * - Background sync for offline form submissions
 * - Push notification support
 * - Intelligent caching strategies
 * - Periodic background sync for content updates
 * - Network-first with fallback to cache
 */

import { clientsClaim } from "workbox-core";
import { ExpirationPlugin } from "workbox-expiration";
import {
  precacheAndRoute,
  cleanupOutdatedCaches,
  createHandlerBoundToURL,
} from "workbox-precaching";
import { registerRoute, NavigationRoute } from "workbox-routing";
import {
  StaleWhileRevalidate,
  CacheFirst,
  NetworkFirst,
  NetworkOnly,
} from "workbox-strategies";
import { CacheableResponsePlugin } from "workbox-cacheable-response";

declare const self: ServiceWorkerGlobalScope;

// Take control of all pages immediately
clientsClaim();
self.skipWaiting();

// Clean up old caches
cleanupOutdatedCaches();

// Precache all build assets
precacheAndRoute(self.__WB_MANIFEST);

// Cache name constants
const LESSON_CACHE = "tigray-tutor-lessons-v1";
const EXERCISE_CACHE = "tigray-tutor-exercises-v1";
const PROGRESS_CACHE = "tigray-tutor-progress-v1";
const OFFLINE_QUEUE = "tigray-tutor-offline-queue-v1";

// App Shell - Cache first for instant loading
const appShellHandler = createHandlerBoundToURL("/dashboard");
const navigationRoute = new NavigationRoute(appShellHandler, {
  denylist: [/^\/_/, /\/[^/?]+\.[^/]+$/],
});
registerRoute(navigationRoute);

// Lesson content - Network first with long-term cache fallback
registerRoute(
  ({ url }) => url.pathname.startsWith("/api/lessons"),
  new NetworkFirst({
    cacheName: LESSON_CACHE,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 7 * 24 * 60 * 60, // 7 days
        purgeOnQuotaError: true,
      }),
    ],
  })
);

// Exercise data - Cache first for instant access
registerRoute(
  ({ url }) => url.pathname.startsWith("/api/exercises"),
  new CacheFirst({
    cacheName: EXERCISE_CACHE,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
        purgeOnQuotaError: true,
      }),
    ],
  })
);

// User progress - Network first with cache fallback
registerRoute(
  ({ url }) => url.pathname.startsWith("/api/progress"),
  new NetworkFirst({
    cacheName: PROGRESS_CACHE,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 30,
        maxAgeSeconds: 24 * 60 * 60, // 1 day
      }),
    ],
  })
);

// Background Sync for offline submissions
self.addEventListener("sync", (event: any) => {
  if (event.tag === "sync-progress") {
    event.waitUntil(syncProgress());
  } else if (event.tag === "sync-exercises") {
    event.waitUntil(syncExercises());
  }
});

async function syncProgress() {
  try {
    const cache = await caches.open(OFFLINE_QUEUE);
    const requests = await cache.keys();

    for (const request of requests) {
      if (request.url.includes("/api/progress")) {
        const response = await cache.match(request);
        if (response) {
          const data = await response.json();
          // Retry sending the progress data
          await fetch(request, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          // Remove from queue on success
          await cache.delete(request);
        }
      }
    }

    // Notify clients that sync completed
    const clients = await self.clients.matchAll();
    clients.forEach((client) => {
      client.postMessage({
        type: "SYNC_COMPLETED",
        tag: "progress",
      });
    });
  } catch (error) {
    console.error("Background sync failed:", error);
  }
}

async function syncExercises() {
  try {
    const cache = await caches.open(OFFLINE_QUEUE);
    const requests = await cache.keys();

    for (const request of requests) {
      if (request.url.includes("/api/exercises")) {
        const response = await cache.match(request);
        if (response) {
          const data = await response.json();
          await fetch(request, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          await cache.delete(request);
        }
      }
    }

    const clients = await self.clients.matchAll();
    clients.forEach((client) => {
      client.postMessage({
        type: "SYNC_COMPLETED",
        tag: "exercises",
      });
    });
  } catch (error) {
    console.error("Exercise sync failed:", error);
  }
}

// Handle POST requests when offline
self.addEventListener("fetch", (event: FetchEvent) => {
  if (event.request.method === "POST") {
    event.respondWith(
      fetch(event.request.clone()).catch(async () => {
        // If offline, cache the request for later
        const cache = await caches.open(OFFLINE_QUEUE);
        const body = await event.request.clone().text();
        const response = new Response(body, {
          headers: { "Content-Type": "application/json" },
        });
        await cache.put(event.request, response);

        // Register background sync
        if ("sync" in self.registration) {
          if (event.request.url.includes("/api/progress")) {
            await (self.registration as any).sync.register("sync-progress");
          } else if (event.request.url.includes("/api/exercises")) {
            await (self.registration as any).sync.register("sync-exercises");
          }
        }

        return new Response(JSON.stringify({ offline: true, queued: true }), {
          status: 202,
          headers: { "Content-Type": "application/json" },
        });
      })
    );
  }
});

// Push notification support
self.addEventListener("push", (event: any) => {
  const data = event.data?.json() ?? {};
  const title = data.title || "Tigray Tutor";
  const options = {
    body: data.body || "You have a new notification",
    icon: "/icons/icon-192x192.png",
    badge: "/icons/icon-72x72.png",
    vibrate: [200, 100, 200],
    data: {
      url: data.url || "/",
      dateOfArrival: Date.now(),
    },
    actions: [
      { action: "open", title: "Open", icon: "/icons/icon-72x72.png" },
      { action: "close", title: "Close", icon: "/icons/icon-72x72.png" },
    ],
    tag: data.tag || "default",
    requireInteraction: false,
    renotify: true,
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

// Handle notification clicks
self.addEventListener("notificationclick", (event: any) => {
  event.notification.close();

  if (event.action === "close") {
    return;
  }

  const urlToOpen = event.notification.data?.url || "/";

  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        // Check if there's already a window open
        for (const client of clientList) {
          if (client.url === urlToOpen && "focus" in client) {
            return client.focus();
          }
        }
        // Open new window
        if (self.clients.openWindow) {
          return self.clients.openWindow(urlToOpen);
        }
      })
  );
});

// Periodic background sync (when supported)
self.addEventListener("periodicsync", (event: any) => {
  if (event.tag === "update-lessons") {
    event.waitUntil(updateLessons());
  }
});

async function updateLessons() {
  try {
    const response = await fetch("/api/lessons?latest=true");
    if (response.ok) {
      const cache = await caches.open(LESSON_CACHE);
      await cache.put("/api/lessons", response);

      // Notify clients of new content
      const clients = await self.clients.matchAll();
      clients.forEach((client) => {
        client.postMessage({
          type: "NEW_CONTENT_AVAILABLE",
        });
      });
    }
  } catch (error) {
    console.error("Failed to update lessons:", error);
  }
}

// Listen for messages from the client
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }

  if (event.data && event.data.type === "CACHE_URLS") {
    const urlsToCache = event.data.urls || [];
    event.waitUntil(
      caches.open(LESSON_CACHE).then((cache) => {
        return cache.addAll(urlsToCache);
      })
    );
  }

  if (event.data && event.data.type === "CLEAR_CACHE") {
    event.waitUntil(
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName.startsWith("tigray-tutor-")) {
              return caches.delete(cacheName);
            }
          })
        );
      })
    );
  }
});

console.log("Tigray Tutor Service Worker loaded and ready!");
