"use client";

import { useEffect, useState } from "react";
import Link from "@/components/LocaleLink";
import { useAuth } from "@/components/auth/AuthProvider";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  BookOpen,
  Users,
  MessageSquare,
  Upload,
  TrendingUp,
  ArrowRight,
  GraduationCap,
  Clock,
  Star,
} from "lucide-react";

/**
 * Teacher Dashboard
 * 
 * Home page for teachers:
 * - Their uploaded materials
 * - Students using their content
 * - AI feedback to review
 */
export default function TeacherDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalMaterials: 0,
    totalStudents: 0,
    pendingReviews: 0,
    totalViews: 0,
  });

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/signin");
    }
    // TODO: Fetch teacher-specific stats from Firestore
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#f6faf8] dark:bg-[#07110f]">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 text-lg font-black text-white shadow-xl" lang="ti">ት</div>
      </div>
    );
  }

  const quickActions = [
    {
      title: "Upload Materials",
      description: "Add new lesson content",
      href: "/teacher/materials",
      icon: Upload,
      color: "text-blue-600",
    },
    {
      title: "View Students",
      description: "See student activity",
      href: "/teacher/students",
      icon: Users,
      color: "text-green-600",
    },
    {
      title: "Review Feedback",
      description: "Check AI responses",
      href: "/teacher/feedback",
      icon: MessageSquare,
      color: "text-orange-600",
    },
  ];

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
              <Link href="/teacher/feedback" className="text-sm hover:text-primary">
                Feedback
              </Link>
            </nav>
            <ThemeToggle />
            <span className="text-sm text-muted-foreground">{user?.email}</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto space-y-8 px-4 py-8 lg:py-10">
        {/* Welcome */}
        <div>
          <h1 className="text-3xl font-black tracking-tight text-gray-950 dark:text-white">
            Welcome back{user?.displayName ? `, ${user.displayName}` : ""}!
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your teaching materials and track student progress
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">My Materials</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalMaterials}</div>
              <p className="text-xs text-muted-foreground">Uploaded lessons</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Students Reached</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalStudents}</div>
              <p className="text-xs text-muted-foreground">Using your content</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Content Views</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalViews}</div>
              <p className="text-xs text-muted-foreground">Total interactions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
              <Clock className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingReviews}</div>
              <p className="text-xs text-muted-foreground">Flagged responses</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {quickActions.map((action) => (
              <Link key={action.href} href={action.href}>
                <Card className="h-full cursor-pointer transition-all hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/5">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-emerald-50 p-2.5 dark:bg-emerald-950/40">
                        <action.icon className={`h-5 w-5 ${action.color}`} />
                      </div>
                      <div>
                        <CardTitle className="text-base">{action.title}</CardTitle>
                        <CardDescription>{action.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-primary">
                      <span>Go to page</span>
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest interactions with your materials</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No recent activity yet.</p>
              <p className="text-sm">Upload materials to start tracking student engagement.</p>
              <Link href="/teacher/materials">
                <Button className="mt-4">Upload First Lesson</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Tips for Teachers */}
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4">
            <h3 className="font-medium text-blue-800 dark:text-blue-200 mb-2">
              💡 Teacher Tips
            </h3>
            <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
              <li>• Upload PDF materials with clear subject and grade labels</li>
              <li>• Support Tigrinya and English content for better accessibility</li>
              <li>• Review flagged AI responses to improve tutoring quality</li>
              <li>• Check student activity to see what topics need more content</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
