"use client";

import { AppShell } from "@/components/layout/AppShell";
import { TigrayTutorChat } from "@/components/TigrayTutorChat";

/**
 * Chat Page
 * 
 * Dedicated page for AI tutor chat.
 * Uses the existing TigrayTutorChat component.
 */
export default function ChatPage() {
  return (
    <AppShell title="Chat Tutor">
      <div className="max-w-4xl mx-auto">
        <div className="mb-4">
          <p className="text-muted-foreground">
            Ask questions in Tigrinya (ትግርኛ) or English. Your AI tutor is here to help!
          </p>
        </div>
        <TigrayTutorChat />
      </div>
    </AppShell>
  );
}
