"use client";

import { AppShell } from "@/components/layout/AppShell";
import { EmptyState } from "@/components/shared/EmptyState";
import { Bookmark } from "lucide-react";

/**
 * Saved Page
 * 
 * Bookmarked lessons and content.
 */
export default function SavedPage() {
  // TODO: Fetch saved items from Firestore
  const savedItems: any[] = [];

  return (
    <AppShell title="Saved">
      <div className="space-y-6">
        {savedItems.length === 0 ? (
          <EmptyState
            icon={<Bookmark className="h-6 w-6 text-muted-foreground" />}
            title="No saved items"
            description="Bookmark lessons and exercises to access them quickly later"
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Saved items would go here */}
          </div>
        )}
      </div>
    </AppShell>
  );
}
