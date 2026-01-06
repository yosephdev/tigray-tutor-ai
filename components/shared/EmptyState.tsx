"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FolderOpen, Search, BookOpen, FileQuestion } from "lucide-react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center",
        className
      )}
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
        {icon || <FolderOpen className="h-6 w-6 text-muted-foreground" />}
      </div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground max-w-sm">{description}</p>
      {action && (
        <Button onClick={action.onClick} className="mt-4">
          {action.label}
        </Button>
      )}
    </div>
  );
}

// Pre-configured empty states
export function NoLessons({ onAction }: { onAction?: () => void }) {
  return (
    <EmptyState
      icon={<BookOpen className="h-6 w-6 text-muted-foreground" />}
      title="No lessons yet"
      description="Lessons will appear here once they're added to the curriculum. Check back soon!"
      action={onAction ? { label: "Browse Subjects", onClick: onAction } : undefined}
    />
  );
}

export function NoSearchResults({ query }: { query: string }) {
  return (
    <EmptyState
      icon={<Search className="h-6 w-6 text-muted-foreground" />}
      title="No results found"
      description={`We couldn't find any matches for "${query}". Try adjusting your search.`}
    />
  );
}

export function NoExercises() {
  return (
    <EmptyState
      icon={<FileQuestion className="h-6 w-6 text-muted-foreground" />}
      title="No exercises available"
      description="Complete some lessons first, then exercises will appear here for practice."
    />
  );
}
