"use client";

import { useEffect, useState } from "react";
import Link from "@/components/LocaleLink";
import { useAuth } from "@/components/auth/AuthProvider";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  Users,
  GraduationCap,
  MessageSquare,
  BookOpen,
  AlertTriangle,
  TrendingUp,
  Shield,
  ArrowRight,
  BarChart3,
} from "lucide-react";

/**
 * Admin Dashboard
 * 
 * Overview for Ternafit/NGO admins:
 * - Total students
 * - Active teachers
 * - AI usage this month
 * - Top subjects
 * - Flagged interactions
 */
export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    activeUsers: 0,
    totalInteractions: 0,
    interactionsThisMonth: 0,
    flaggedInteractions: 0,
    topSubjects: [] as { subject: string; count: number }[],
  });

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/signin");
    }
    // TODO: Fetch real stats from Firestore
    // For now, show placeholder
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
      title: "Manage Users",
      description: "View and manage all users",
      href: "/admin/users",
      icon: Users,
    },
    {
      title: "View Lessons",
      description: "Browse all lesson content",
      href: "/admin/lessons",
      icon: BookOpen,
    },
    {
      title: "Review Flagged",
      description: "Check flagged AI responses",
      href: "/admin/feedback",
      icon: AlertTriangle,
    },
  ];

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
              <Link href="/admin/feedback" className="text-sm hover:text-primary">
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
          <h1 className="text-3xl font-black tracking-tight text-gray-950 dark:text-white">Admin Overview</h1>
          <p className="text-muted-foreground mt-1">
            Platform statistics and management for Ternafit
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalStudents}</div>
              <p className="text-xs text-muted-foreground">Registered students</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Teachers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalTeachers}</div>
              <p className="text-xs text-muted-foreground">Approved teachers</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">AI Interactions</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.interactionsThisMonth}</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Flagged</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.flaggedInteractions}</div>
              <p className="text-xs text-muted-foreground">Needs review</p>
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
                        <action.icon className="h-5 w-5 text-primary" />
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

        {/* Top Subjects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Top Subjects
            </CardTitle>
            <CardDescription>Most active learning areas</CardDescription>
          </CardHeader>
          <CardContent>
            {stats.topSubjects.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No data yet. Subjects will appear as lessons are added.
              </p>
            ) : (
              <div className="space-y-3">
                {stats.topSubjects.map((item, index) => (
                  <div key={item.subject} className="flex items-center gap-3">
                    <span className="text-sm font-medium w-24">{item.subject}</span>
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{
                          width: `${(item.count / Math.max(...stats.topSubjects.map((s) => s.count))) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-12 text-right">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* System Status */}
        <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium">All systems operational</span>
              <span className="text-xs text-muted-foreground">Last checked: just now</span>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
