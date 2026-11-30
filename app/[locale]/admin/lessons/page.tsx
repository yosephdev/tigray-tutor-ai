"use client";

import { useEffect, useState } from "react";
import Link from "@/components/LocaleLink";
import { useAuth } from "@/components/auth/AuthProvider";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  BookOpen,
  Shield,
  Search,
  ChevronLeft,
  Globe,
  User,
  Calendar,
  Eye,
  EyeOff,
  Filter,
} from "lucide-react";

interface LessonRecord {
  id: string;
  title: string;
  subject: string;
  gradeLevel: number;
  language: "en" | "ti";
  uploadedBy: string;
  teacherName: string;
  uploadedAt: Date;
  isActive: boolean;
  viewCount: number;
}

/**
 * Admin Lessons Page
 * 
 * Overview of all lessons for admins:
 * - All uploaded content
 * - Filter by subject, grade, teacher
 * - Toggle visibility
 */
export default function AdminLessonsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [lessons, setLessons] = useState<LessonRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/signin");
      return;
    }
    // TODO: Fetch all lessons from Firestore
    setIsLoading(false);
  }, [user, loading, router]);

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#f6faf8] dark:bg-[#07110f]">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 text-lg font-black text-white shadow-xl" lang="ti">ት</div>
      </div>
    );
  }

  const subjects = [
    "all",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "Tigrinya",
    "History",
    "Geography",
  ];

  const filteredLessons = lessons.filter((lesson) => {
    const matchesSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.teacherName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = subjectFilter === "all" || lesson.subject === subjectFilter;
    return matchesSearch && matchesSubject;
  });

  const stats = {
    total: lessons.length,
    active: lessons.filter((l) => l.isActive).length,
    english: lessons.filter((l) => l.language === "en").length,
    tigrinya: lessons.filter((l) => l.language === "ti").length,
  };

  const toggleVisibility = (id: string) => {
    setLessons(
      lessons.map((l) => (l.id === id ? { ...l, isActive: !l.isActive } : l))
    );
    // TODO: Update Firestore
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
              <Link href="/admin/lessons" className="text-sm text-primary font-medium">
                Lessons
              </Link>
              <Link href="/admin/feedback" className="text-sm hover:text-primary">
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
          <span>Lessons</span>
        </div>

        {/* Title */}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <BookOpen className="h-8 w-8" />
            All Lessons
          </h1>
          <p className="text-muted-foreground mt-1">
            Content uploaded by teachers across the platform
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">Total Lessons</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold text-green-600">{stats.active}</div>
              <p className="text-xs text-muted-foreground">Active</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold text-blue-600">{stats.english}</div>
              <p className="text-xs text-muted-foreground">English</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold text-cyan-600">{stats.tigrinya}</div>
              <p className="text-xs text-muted-foreground">Tigrinya</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by title or teacher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <select
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  className="h-10 px-3 rounded-md border bg-background"
                >
                  {subjects.map((s) => (
                    <option key={s} value={s}>
                      {s === "all" ? "All Subjects" : s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lessons Table */}
        <Card>
          <CardHeader>
            <CardTitle>Lessons ({filteredLessons.length})</CardTitle>
            <CardDescription>All lesson content across the platform</CardDescription>
          </CardHeader>
          <CardContent>
            {filteredLessons.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">No lessons found</h3>
                <p className="text-muted-foreground">
                  {lessons.length === 0
                    ? "Teachers haven&apos;t uploaded any content yet."
                    : "Try adjusting your search or filter."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b text-left">
                      <th className="pb-3 font-medium">Title</th>
                      <th className="pb-3 font-medium">Subject</th>
                      <th className="pb-3 font-medium">Grade</th>
                      <th className="pb-3 font-medium">Language</th>
                      <th className="pb-3 font-medium">Teacher</th>
                      <th className="pb-3 font-medium">Views</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLessons.map((lesson) => (
                      <tr key={lesson.id} className="border-b hover:bg-muted/50">
                        <td className="py-3">
                          <span className="font-medium">{lesson.title}</span>
                        </td>
                        <td className="py-3">{lesson.subject}</td>
                        <td className="py-3">Grade {lesson.gradeLevel}</td>
                        <td className="py-3">
                          <span className="flex items-center gap-1">
                            <Globe className="h-3 w-3" />
                            {lesson.language === "en" ? "EN" : "TI"}
                          </span>
                        </td>
                        <td className="py-3">
                          <span className="flex items-center gap-1 text-sm text-muted-foreground">
                            <User className="h-3 w-3" />
                            {lesson.teacherName}
                          </span>
                        </td>
                        <td className="py-3">{lesson.viewCount}</td>
                        <td className="py-3">
                          {lesson.isActive ? (
                            <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                              Active
                            </span>
                          ) : (
                            <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300">
                              Hidden
                            </span>
                          )}
                        </td>
                        <td className="py-3">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toggleVisibility(lesson.id)}
                            title={lesson.isActive ? "Hide lesson" : "Show lesson"}
                          >
                            {lesson.isActive ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
