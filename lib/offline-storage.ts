/**
 * Advanced Offline Storage Module
 *
 * Handles offline data persistence using IndexedDB and Cache API
 * Features:
 * - Lesson content caching
 * - Progress tracking offline
 * - Exercise data storage
 * - Background sync queue
 * - Automatic online/offline sync
 */

interface Lesson {
  id: string;
  title: string;
  content: string;
  subject: string;
  grade: number;
  cachedAt: number;
}

interface Progress {
  id: string;
  lessonId: string;
  userId: string;
  score: number;
  completedAt: number;
  synced: boolean;
}

interface Exercise {
  id: string;
  lessonId: string;
  question: string;
  answer: string;
  userAnswer?: string;
  submittedAt?: number;
  synced: boolean;
}

interface QueueItem {
  id: string;
  type: "progress" | "exercise" | "lesson";
  data: any;
  timestamp: number;
  retryCount: number;
}

export class OfflineStorage {
  private dbName = "TigrayTutorDB";
  private version = 2;
  private db: IDBDatabase | null = null;

  /**
   * Initialize IndexedDB connection
   */
  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event: any) => {
        const db = event.target.result;

        // Lessons store
        if (!db.objectStoreNames.contains("lessons")) {
          const lessonStore = db.createObjectStore("lessons", {
            keyPath: "id",
          });
          lessonStore.createIndex("subject", "subject", { unique: false });
          lessonStore.createIndex("grade", "grade", { unique: false });
          lessonStore.createIndex("cachedAt", "cachedAt", { unique: false });
        }

        // Progress store
        if (!db.objectStoreNames.contains("progress")) {
          const progressStore = db.createObjectStore("progress", {
            keyPath: "id",
          });
          progressStore.createIndex("lessonId", "lessonId", { unique: false });
          progressStore.createIndex("userId", "userId", { unique: false });
          progressStore.createIndex("synced", "synced", { unique: false });
        }

        // Exercises store
        if (!db.objectStoreNames.contains("exercises")) {
          const exerciseStore = db.createObjectStore("exercises", {
            keyPath: "id",
          });
          exerciseStore.createIndex("lessonId", "lessonId", { unique: false });
          exerciseStore.createIndex("synced", "synced", { unique: false });
        }

        // Sync queue store
        if (!db.objectStoreNames.contains("syncQueue")) {
          const queueStore = db.createObjectStore("syncQueue", {
            keyPath: "id",
            autoIncrement: true,
          });
          queueStore.createIndex("type", "type", { unique: false });
          queueStore.createIndex("timestamp", "timestamp", { unique: false });
        }
      };
    });
  }

  /**
   * Cache lessons for offline access
   */
  async cacheLessons(lessons: Lesson[]): Promise<void> {
    await this.ensureDB();
    const transaction = this.db!.transaction(["lessons"], "readwrite");
    const store = transaction.objectStore("lessons");

    for (const lesson of lessons) {
      const lessonWithTimestamp = {
        ...lesson,
        cachedAt: Date.now(),
      };
      await store.put(lessonWithTimestamp);
    }

    // Also cache in Cache API for faster retrieval
    if ("caches" in window) {
      const cache = await caches.open("tigray-tutor-lessons-v1");
      await cache.put(
        "/api/lessons/cached",
        new Response(JSON.stringify(lessons), {
          headers: { "Content-Type": "application/json" },
        })
      );
    }
  }

  /**
   * Get cached lessons
   */
  async getCachedLessons(filters?: {
    subject?: string;
    grade?: number;
  }): Promise<Lesson[]> {
    await this.ensureDB();

    // Try Cache API first for speed
    if ("caches" in window) {
      try {
        const cache = await caches.open("tigray-tutor-lessons-v1");
        const response = await cache.match("/api/lessons/cached");
        if (response) {
          const lessons = await response.json();
          return this.filterLessons(lessons, filters);
        }
      } catch (error) {
        console.warn("Cache API failed, falling back to IndexedDB");
      }
    }

    // Fallback to IndexedDB
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["lessons"], "readonly");
      const store = transaction.objectStore("lessons");
      const request = store.getAll();

      request.onsuccess = () => {
        const lessons = request.result;
        resolve(this.filterLessons(lessons, filters));
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Save progress offline
   */
  async saveProgress(progress: Omit<Progress, "id">): Promise<string> {
    await this.ensureDB();
    const progressWithId: Progress = {
      ...progress,
      id: `progress_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      synced: false,
    };

    const transaction = this.db!.transaction(["progress"], "readwrite");
    const store = transaction.objectStore("progress");
    await store.put(progressWithId);

    // Add to sync queue
    await this.addToSyncQueue("progress", progressWithId);

    return progressWithId.id;
  }

  /**
   * Get user progress
   */
  async getProgress(userId: string, lessonId?: string): Promise<Progress[]> {
    await this.ensureDB();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["progress"], "readonly");
      const store = transaction.objectStore("progress");
      const index = store.index("userId");
      const request = index.getAll(userId);

      request.onsuccess = () => {
        let results = request.result;
        if (lessonId) {
          results = results.filter((p) => p.lessonId === lessonId);
        }
        resolve(results);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Save exercise response offline
   */
  async saveExercise(exercise: Omit<Exercise, "id">): Promise<string> {
    await this.ensureDB();
    const exerciseWithId: Exercise = {
      ...exercise,
      id: `exercise_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      synced: false,
    };

    const transaction = this.db!.transaction(["exercises"], "readwrite");
    const store = transaction.objectStore("exercises");
    await store.put(exerciseWithId);

    // Add to sync queue
    await this.addToSyncQueue("exercise", exerciseWithId);

    return exerciseWithId.id;
  }

  /**
   * Get exercises for a lesson
   */
  async getExercises(lessonId: string): Promise<Exercise[]> {
    await this.ensureDB();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["exercises"], "readonly");
      const store = transaction.objectStore("exercises");
      const index = store.index("lessonId");
      const request = index.getAll(lessonId);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Add item to sync queue
   */
  private async addToSyncQueue(
    type: QueueItem["type"],
    data: any
  ): Promise<void> {
    await this.ensureDB();
    const queueItem: Omit<QueueItem, "id"> = {
      type,
      data,
      timestamp: Date.now(),
      retryCount: 0,
    };

    const transaction = this.db!.transaction(["syncQueue"], "readwrite");
    const store = transaction.objectStore("syncQueue");
    await store.add(queueItem);

    // Try to sync immediately if online
    if (navigator.onLine) {
      this.syncWhenOnline();
    }
  }

  /**
   * Sync all offline data when back online
   */
  async syncWhenOnline(): Promise<void> {
    if (!navigator.onLine) {
      console.log("Currently offline, sync will retry when online");
      return;
    }

    await this.ensureDB();
    console.log("Syncing offline data...");

    try {
      // Get all unsynced items
      const queueItems = await this.getSyncQueue();

      for (const item of queueItems) {
        try {
          await this.syncItem(item);
          await this.removeFromSyncQueue(item.id);
        } catch (error) {
          console.error(`Failed to sync item ${item.id}:`, error);
          await this.incrementRetryCount(item.id);
        }
      }

      // Mark synced items in their respective stores
      await this.markProgressAsSynced();
      await this.markExercisesAsSynced();

      console.log("Sync completed successfully");
    } catch (error) {
      console.error("Sync failed:", error);
      throw error;
    }
  }

  /**
   * Sync individual item
   */
  private async syncItem(item: QueueItem): Promise<void> {
    const endpoint = `/api/${item.type}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item.data),
    });

    if (!response.ok) {
      throw new Error(`Sync failed: ${response.statusText}`);
    }
  }

  /**
   * Get sync queue items
   */
  private async getSyncQueue(): Promise<QueueItem[]> {
    await this.ensureDB();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["syncQueue"], "readonly");
      const store = transaction.objectStore("syncQueue");
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Remove item from sync queue
   */
  private async removeFromSyncQueue(id: string): Promise<void> {
    await this.ensureDB();
    const transaction = this.db!.transaction(["syncQueue"], "readwrite");
    const store = transaction.objectStore("syncQueue");
    await store.delete(id);
  }

  /**
   * Increment retry count for failed sync
   */
  private async incrementRetryCount(id: string): Promise<void> {
    await this.ensureDB();
    const transaction = this.db!.transaction(["syncQueue"], "readwrite");
    const store = transaction.objectStore("syncQueue");
    const request = store.get(id);

    request.onsuccess = async () => {
      const item = request.result;
      if (item) {
        item.retryCount += 1;
        // Remove after 5 failed attempts
        if (item.retryCount >= 5) {
          await store.delete(id);
        } else {
          await store.put(item);
        }
      }
    };
  }

  /**
   * Mark progress items as synced
   */
  private async markProgressAsSynced(): Promise<void> {
    await this.ensureDB();
    const transaction = this.db!.transaction(["progress"], "readwrite");
    const store = transaction.objectStore("progress");
    const index = store.index("synced");
    const request = index.getAll(IDBKeyRange.only(0));

    request.onsuccess = async () => {
      const items = request.result;
      for (const item of items) {
        item.synced = true;
        await store.put(item);
      }
    };
  }

  /**
   * Mark exercises as synced
   */
  private async markExercisesAsSynced(): Promise<void> {
    await this.ensureDB();
    const transaction = this.db!.transaction(["exercises"], "readwrite");
    const store = transaction.objectStore("exercises");
    const index = store.index("synced");
    const request = index.getAll(IDBKeyRange.only(0));

    request.onsuccess = async () => {
      const items = request.result;
      for (const item of items) {
        item.synced = true;
        await store.put(item);
      }
    };
  }

  /**
   * Clear all cached data
   */
  async clearCache(): Promise<void> {
    await this.ensureDB();

    // Clear IndexedDB
    const stores = ["lessons", "progress", "exercises", "syncQueue"];
    const transaction = this.db!.transaction(stores, "readwrite");

    for (const storeName of stores) {
      const store = transaction.objectStore(storeName);
      await store.clear();
    }

    // Clear Cache API
    if ("caches" in window) {
      const cacheNames = await caches.keys();
      for (const cacheName of cacheNames) {
        if (cacheName.startsWith("tigray-tutor-")) {
          await caches.delete(cacheName);
        }
      }
    }
  }

  /**
   * Get storage usage stats
   */
  async getStorageStats(): Promise<{
    usage: number;
    quota: number;
    percentage: number;
  }> {
    if ("storage" in navigator && "estimate" in navigator.storage) {
      const estimate = await navigator.storage.estimate();
      const usage = estimate.usage || 0;
      const quota = estimate.quota || 0;
      const percentage = quota > 0 ? (usage / quota) * 100 : 0;

      return { usage, quota, percentage };
    }

    return { usage: 0, quota: 0, percentage: 0 };
  }

  /**
   * Ensure database is initialized
   */
  private async ensureDB(): Promise<void> {
    if (!this.db) {
      await this.init();
    }
  }

  /**
   * Filter lessons by criteria
   */
  private filterLessons(
    lessons: Lesson[],
    filters?: { subject?: string; grade?: number }
  ): Lesson[] {
    if (!filters) return lessons;

    return lessons.filter((lesson) => {
      if (filters.subject && lesson.subject !== filters.subject) return false;
      if (filters.grade && lesson.grade !== filters.grade) return false;
      return true;
    });
  }
}

// Singleton instance
export const offlineStorage = new OfflineStorage();

// Auto-initialize when module loads
if (typeof window !== "undefined") {
  offlineStorage.init().catch(console.error);

  // Listen for online event to trigger sync
  window.addEventListener("online", () => {
    console.log("Back online! Starting sync...");
    offlineStorage.syncWhenOnline().catch(console.error);
  });
}
