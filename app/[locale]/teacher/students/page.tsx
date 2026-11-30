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
  Users,
  GraduationCap,
  ChevronLeft,
  Search,
  MessageSquare,
  Clock,
  TrendingUp,
  BookOpen,
} from "lucide-react";

interface StudentActivity {
  id: string;
  displayName: string;
  email: string;
  gradeLevel: number;
  totalInteractions: number;
  lastActiveAt: Date;
  topSubjects: string[];
}

/**
 * Teacher Students Page
 * 
 * Shows teachers:
 * - Students who have used their materials
 * - Activity levels
 * - Subjects of interest
 */
export default function TeacherStudentsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [students, setStudents] = useState<StudentActivity[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/signin");
      return;
    }
    // TODO: Fetch students who have interacted with teacher's content
    setIsLoading(false);
  }, [user, loading, router]);

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#f6faf8] dark:bg-[#07110f]">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 text-lg font-black text-white shadow-xl" lang="ti">ት</div>
      </div>
    );
  }

  const filteredStudents = students.filter(
    (s) =>
      s.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalStudents: students.length,
    activeThisWeek: students.filter(
      (s) => Date.now() - s.lastActiveAt.getTime() < 7 * 24 * 60 * 60 * 1000
    ).length,
    totalInteractions: students.reduce((sum, s) => sum + s.totalInteractions, 0),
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
              <Link href="/teacher/students" className="text-sm text-primary font-medium">
                Students
              </Link>
              <Link href="/teacher/feedback" className="text-sm hover:text-primary">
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
          <span>Students</span>
        </div>

        {/* Title */}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Users className="h-8 w-8" />
            Student Activity
          </h1>
          <p className="text-muted-foreground mt-1">
            Students learning from your materials
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <Users className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.totalStudents}</div>
                  <p className="text-xs text-muted-foreground">Total Students</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.activeThisWeek}</div>
                  <p className="text-xs text-muted-foreground">Active This Week</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-8 w-8 text-cyan-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.totalInteractions}</div>
                  <p className="text-xs text-muted-foreground">Total Interactions</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Students List */}
        <Card>
          <CardHeader>
            <CardTitle>Students ({filteredStudents.length})</CardTitle>
            <CardDescription>
              Students who have learned from your uploaded content
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredStudents.length === 0 ? (
              <div className="text-center py-12">
                <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">No students yet</h3>
                <p className="text-muted-foreground mb-4">
                  {students.length === 0
                    ? "Students will appear here when they interact with your materials."
                    : "No students match your search."}
                </p>
                {students.length === 0 && (
                  <Link href="/teacher/materials">
                    <Button>Upload Materials</Button>
                  </Link>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredStudents.map((student) => (
                  <div
                    key={student.id}
                    className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="font-medium text-primary">
                          {student.displayName?.[0]?.toUpperCase() || "S"}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-medium">{student.displayName || "Anonymous"}</h3>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                          <span>Grade {student.gradeLevel}</span>
                          <span className="flex items-center gap-1">
                            <MessageSquare className="h-3 w-3" />
                            {student.totalInteractions} questions
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {getTimeAgo(student.lastActiveAt)}
                      </div>
                      {student.topSubjects.length > 0 && (
                        <div className="flex items-center gap-1 mt-1">
                          {student.topSubjects.slice(0, 2).map((subject) => (
                            <span
                              key={subject}
                              className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary"
                            >
                              {subject}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Privacy Note */}
        <Card className="bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
          <CardContent className="p-4">
            <h3 className="font-medium text-amber-800 dark:text-amber-200 mb-2">
              🔒 Privacy Note
            </h3>
            <p className="text-sm text-amber-700 dark:text-amber-300">
              Student data shown here is limited to learning activity only. No grades or personal
              assessments are stored. This data helps track educational impact for NGO reporting
              without compromising student privacy.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

function getTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  
  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString();
}
