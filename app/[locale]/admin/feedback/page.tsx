"use client";

import { useEffect, useState } from "react";
import Link from "@/components/LocaleLink";
import { useAuth } from "@/components/auth/AuthProvider";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  MessageSquare,
  Shield,
  ChevronLeft,
  AlertTriangle,
  CheckCircle,
  Clock,
  Flag,
  User,
  BookOpen,
  ThumbsUp,
  ThumbsDown,
  Trash2,
} from "lucide-react";

interface FlaggedInteraction {
  id: string;
  studentQuestion: string;
  aiResponse: string;
  lessonTitle: string;
  subject: string;
  studentId: string;
  studentEmail: string;
  teacherId?: string;
  teacherName?: string;
  flaggedAt: Date;
  flagReason: string;
  status: "pending" | "resolved" | "dismissed";
  adminNote?: string;
}

/**
 * Admin Feedback Page
 * 
 * Platform-wide review of flagged AI responses:
 * - View all flagged interactions
 * - Resolve or dismiss flags
 * - Add admin notes
 */
export default function AdminFeedbackPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [flaggedItems, setFlaggedItems] = useState<FlaggedInteraction[]>([]);
  const [filter, setFilter] = useState<"all" | "pending" | "resolved" | "dismissed">("pending");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/signin");
      return;
    }
    // TODO: Fetch flagged interactions from Firestore
    setIsLoading(false);
  }, [user, loading, router]);

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#f6faf8] dark:bg-[#07110f]">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 text-lg font-black text-white shadow-xl" lang="ti">ት</div>
      </div>
    );
  }

  const filteredItems = flaggedItems.filter((item) => {
    if (filter === "all") return true;
    return item.status === filter;
  });

  const stats = {
    total: flaggedItems.length,
    pending: flaggedItems.filter((i) => i.status === "pending").length,
    resolved: flaggedItems.filter((i) => i.status === "resolved").length,
    dismissed: flaggedItems.filter((i) => i.status === "dismissed").length,
  };

  const handleResolve = (id: string) => {
    setFlaggedItems(
      flaggedItems.map((item) =>
        item.id === id ? { ...item, status: "resolved" as const } : item
      )
    );
    // TODO: Update Firestore
  };

  const handleDismiss = (id: string) => {
    setFlaggedItems(
      flaggedItems.map((item) =>
        item.id === id ? { ...item, status: "dismissed" as const } : item
      )
    );
    // TODO: Update Firestore
  };

  const statusColors = {
    pending: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    resolved: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
    dismissed: "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300",
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_80%_0%,rgba(16,185,129,.09),transparent_28%),#f6faf8] dark:bg-[radial-gradient(circle_at_80%_0%,rgba(16,185,129,.08),transparent_28%),#07110f]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-emerald-900/10 bg-white/80 shadow-sm shadow-emerald-950/[.03] backdrop-blur-xl dark:border-emerald-100/10 dark:bg-[#07110f]/80">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Admin Dashboard</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-4">
              <Link href="/admin/users" className="text-sm hover:text-primary">
                Users
              </Link>
              <Link href="/admin/lessons" className="text-sm hover:text-primary">
                Lessons
              </Link>
              <Link href="/admin/feedback" className="text-sm text-primary font-medium">
                Feedback
              </Link>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <Link href="/admin" className="text-muted-foreground hover:text-foreground flex items-center gap-1">
            <ChevronLeft className="h-4 w-4" />
            Admin
          </Link>
          <span className="text-muted-foreground">/</span>
          <span>Feedback</span>
        </div>

        {/* Title */}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-orange-500" />
            Flagged Responses
          </h1>
          <p className="text-muted-foreground mt-1">
            Review AI responses flagged by teachers for quality issues
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card
            className={`cursor-pointer transition-all ${filter === "all" ? "border-primary" : ""}`}
            onClick={() => setFilter("all")}
          >
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <Flag className="h-6 w-6 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.total}</div>
                  <p className="text-xs text-muted-foreground">Total Flagged</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card
            className={`cursor-pointer transition-all ${filter === "pending" ? "border-primary" : ""}`}
            onClick={() => setFilter("pending")}
          >
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <Clock className="h-6 w-6 text-orange-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.pending}</div>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card
            className={`cursor-pointer transition-all ${filter === "resolved" ? "border-primary" : ""}`}
            onClick={() => setFilter("resolved")}
          >
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.resolved}</div>
                  <p className="text-xs text-muted-foreground">Resolved</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card
            className={`cursor-pointer transition-all ${filter === "dismissed" ? "border-primary" : ""}`}
            onClick={() => setFilter("dismissed")}
          >
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <Trash2 className="h-6 w-6 text-gray-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.dismissed}</div>
                  <p className="text-xs text-muted-foreground">Dismissed</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Flagged Items List */}
        <Card>
          <CardHeader>
            <CardTitle>
              {filter === "all" && "All Flagged Responses"}
              {filter === "pending" && "Pending Review"}
              {filter === "resolved" && "Resolved"}
              {filter === "dismissed" && "Dismissed"}
              {" "}({filteredItems.length})
            </CardTitle>
            <CardDescription>
              AI responses that have been flagged for review
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredItems.length === 0 ? (
              <div className="text-center py-12">
                <CheckCircle className="h-12 w-12 mx-auto text-green-500 mb-4" />
                <h3 className="text-lg font-medium">No flagged responses</h3>
                <p className="text-muted-foreground">
                  {flaggedItems.length === 0
                    ? "Great! No AI responses have been flagged."
                    : `No ${filter} items to show.`}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-lg border"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3 text-sm">
                        <span className={`text-xs px-2 py-1 rounded-full ${statusColors[item.status]}`}>
                          {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                        </span>
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <BookOpen className="h-3 w-3" />
                          {item.subject}
                        </span>
                        <span className="text-muted-foreground">
                          {item.flaggedAt.toLocaleDateString()}
                        </span>
                      </div>
                      {item.teacherName && (
                        <span className="text-xs text-muted-foreground">
                          Flagged by: {item.teacherName}
                        </span>
                      )}
                    </div>

                    {/* Flag Reason */}
                    {item.flagReason && (
                      <div className="mb-3 p-2 rounded bg-orange-50 dark:bg-orange-900/20 text-sm">
                        <span className="font-medium text-orange-700 dark:text-orange-300">
                          Flag reason: 
                        </span>{" "}
                        <span className="text-orange-600 dark:text-orange-400">{item.flagReason}</span>
                      </div>
                    )}

                    {/* Question */}
                    <div className="mb-3">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                        Student Question
                      </p>
                      <p className="text-sm bg-muted/50 p-2 rounded">{item.studentQuestion}</p>
                    </div>

                    {/* AI Response */}
                    <div className="mb-3">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                        AI Response (Flagged)
                      </p>
                      <p className="text-sm bg-red-50 dark:bg-red-900/20 p-2 rounded border border-red-200 dark:border-red-800">
                        {item.aiResponse}
                      </p>
                    </div>

                    {/* Admin Note */}
                    {item.adminNote && (
                      <div className="mb-3 p-2 rounded bg-blue-50 dark:bg-blue-900/20 text-sm">
                        <span className="font-medium text-blue-700 dark:text-blue-300">
                          Admin note: 
                        </span>{" "}
                        <span className="text-blue-600 dark:text-blue-400">{item.adminNote}</span>
                      </div>
                    )}

                    {/* Actions */}
                    {item.status === "pending" && (
                      <div className="flex items-center gap-2 pt-2">
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleResolve(item.id)}
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Mark Resolved
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDismiss(item.id)}
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Dismiss
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Guidelines */}
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4">
            <h3 className="font-medium text-blue-800 dark:text-blue-200 mb-2">
              📋 Admin Review Guidelines
            </h3>
            <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
              <li>• <strong>Resolved</strong>: Confirm the flag was valid and take action (e.g., improve AI prompt, retrain)</li>
              <li>• <strong>Dismissed</strong>: Flag was not valid (false positive from teacher)</li>
              <li>• Flagged responses help identify patterns in AI mistakes</li>
              <li>• Use this data for grant reporting on quality assurance measures</li>
              <li>• Consider reaching out to teachers who frequently flag issues</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
