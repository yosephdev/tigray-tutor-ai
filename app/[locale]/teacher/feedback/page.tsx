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
  GraduationCap,
  ChevronLeft,
  ThumbsUp,
  ThumbsDown,
  Flag,
  CheckCircle,
  Clock,
  AlertTriangle,
  User,
  BookOpen,
} from "lucide-react";

interface FeedbackItem {
  id: string;
  interactionId: string;
  studentQuestion: string;
  aiResponse: string;
  lessonTitle: string;
  subject: string;
  studentId: string;
  studentName: string;
  createdAt: Date;
  isFlagged: boolean;
  isReviewed: boolean;
  teacherComment?: string;
}

/**
 * Teacher Feedback Page
 * 
 * Allows teachers to:
 * - Review AI responses to students
 * - Approve or flag problematic responses
 * - Add corrections/comments
 */
export default function TeacherFeedbackPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [feedbackItems, setFeedbackItems] = useState<FeedbackItem[]>([]);
  const [filter, setFilter] = useState<"all" | "flagged" | "pending" | "reviewed">("pending");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/signin");
      return;
    }
    // TODO: Fetch feedback items from Firestore
    setIsLoading(false);
  }, [user, loading, router]);

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#f6faf8] dark:bg-[#07110f]">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 text-lg font-black text-white shadow-xl" lang="ti">ት</div>
      </div>
    );
  }

  const filteredItems = feedbackItems.filter((item) => {
    switch (filter) {
      case "flagged":
        return item.isFlagged;
      case "pending":
        return !item.isReviewed;
      case "reviewed":
        return item.isReviewed;
      default:
        return true;
    }
  });

  const stats = {
    total: feedbackItems.length,
    pending: feedbackItems.filter((i) => !i.isReviewed).length,
    flagged: feedbackItems.filter((i) => i.isFlagged).length,
    reviewed: feedbackItems.filter((i) => i.isReviewed).length,
  };

  const handleApprove = async (id: string) => {
    setFeedbackItems(
      feedbackItems.map((item) =>
        item.id === id ? { ...item, isReviewed: true, isFlagged: false } : item
      )
    );
    // TODO: Update Firestore
  };

  const handleFlag = async (id: string) => {
    setFeedbackItems(
      feedbackItems.map((item) =>
        item.id === id ? { ...item, isFlagged: true, isReviewed: true } : item
      )
    );
    // TODO: Update Firestore
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_80%_0%,rgba(16,185,129,.09),transparent_28%),#f6faf8] dark:bg-[radial-gradient(circle_at_80%_0%,rgba(16,185,129,.08),transparent_28%),#07110f]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-emerald-900/10 bg-white/80 shadow-sm shadow-emerald-950/[.03] backdrop-blur-xl dark:border-emerald-100/10 dark:bg-[#07110f]/80">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/teacher" className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Teacher Dashboard</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-4">
              <Link href="/teacher/materials" className="text-sm hover:text-primary">
                Materials
              </Link>
              <Link href="/teacher/students" className="text-sm hover:text-primary">
                Students
              </Link>
              <Link href="/teacher/feedback" className="text-sm text-primary font-medium">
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
          <Link href="/teacher" className="text-muted-foreground hover:text-foreground flex items-center gap-1">
            <ChevronLeft className="h-4 w-4" />
            Teacher
          </Link>
          <span className="text-muted-foreground">/</span>
          <span>Feedback</span>
        </div>

        {/* Title */}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <MessageSquare className="h-8 w-8" />
            AI Response Review
          </h1>
          <p className="text-muted-foreground mt-1">
            Review and improve AI tutoring responses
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
                <MessageSquare className="h-6 w-6 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.total}</div>
                  <p className="text-xs text-muted-foreground">Total</p>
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
            className={`cursor-pointer transition-all ${filter === "flagged" ? "border-primary" : ""}`}
            onClick={() => setFilter("flagged")}
          >
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-6 w-6 text-red-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.flagged}</div>
                  <p className="text-xs text-muted-foreground">Flagged</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card
            className={`cursor-pointer transition-all ${filter === "reviewed" ? "border-primary" : ""}`}
            onClick={() => setFilter("reviewed")}
          >
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.reviewed}</div>
                  <p className="text-xs text-muted-foreground">Reviewed</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Feedback List */}
        <Card>
          <CardHeader>
            <CardTitle>
              {filter === "all" && "All Responses"}
              {filter === "pending" && "Pending Review"}
              {filter === "flagged" && "Flagged Responses"}
              {filter === "reviewed" && "Reviewed Responses"}
              {" "}({filteredItems.length})
            </CardTitle>
            <CardDescription>
              AI responses to student questions from your materials
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredItems.length === 0 ? (
              <div className="text-center py-12">
                <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">No responses to review</h3>
                <p className="text-muted-foreground">
                  {feedbackItems.length === 0
                    ? "AI responses will appear here when students ask questions."
                    : `No ${filter} items found.`}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-lg border ${
                      item.isFlagged
                        ? "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20"
                        : item.isReviewed
                        ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20"
                        : ""
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3 text-sm">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <User className="h-3 w-3" />
                          {item.studentName || "Student"}
                        </span>
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <BookOpen className="h-3 w-3" />
                          {item.subject}
                        </span>
                        <span className="text-muted-foreground">
                          {item.createdAt.toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        {item.isFlagged && (
                          <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300">
                            <Flag className="h-3 w-3" />
                            Flagged
                          </span>
                        )}
                        {item.isReviewed && !item.isFlagged && (
                          <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300">
                            <CheckCircle className="h-3 w-3" />
                            Approved
                          </span>
                        )}
                      </div>
                    </div>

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
                        AI Response
                      </p>
                      <p className="text-sm bg-muted/50 p-2 rounded">{item.aiResponse}</p>
                    </div>

                    {/* Actions */}
                    {!item.isReviewed && (
                      <div className="flex items-center gap-2 pt-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-green-600 hover:bg-green-50"
                          onClick={() => handleApprove(item.id)}
                        >
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-red-600 hover:bg-red-50"
                          onClick={() => handleFlag(item.id)}
                        >
                          <ThumbsDown className="h-4 w-4 mr-1" />
                          Flag Issue
                        </Button>
                      </div>
                    )}

                    {/* Teacher Comment */}
                    {item.teacherComment && (
                      <div className="mt-3 pt-3 border-t">
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Your Comment
                        </p>
                        <p className="text-sm">{item.teacherComment}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Review Guidelines */}
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4">
            <h3 className="font-medium text-blue-800 dark:text-blue-200 mb-2">
              📝 Review Guidelines
            </h3>
            <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
              <li>• <strong>Approve</strong> responses that are accurate and helpful</li>
              <li>• <strong>Flag</strong> responses with factual errors or inappropriate content</li>
              <li>• Flagged responses help improve the AI model over time</li>
              <li>• Focus on high-priority items (pending review) first</li>
              <li>• Your feedback directly improves student learning outcomes</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
