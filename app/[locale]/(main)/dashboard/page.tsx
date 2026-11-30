"use client";

import { AppShell } from "@/components/layout/AppShell";
import { StatsCard } from "@/components/shared/StatsCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/auth/AuthProvider";
import { siteConfig } from "@/config/site";
import Link from "@/components/LocaleLink";
import {
  BookOpen,
  MessageSquare,
  TrendingUp,
  Clock,
  Target,
  Flame,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

/**
 * Dashboard Page
 * 
 * Main dashboard showing:
 * - Welcome message
 * - Quick stats
 * - Recent activity
 * - Quick actions
 */
export default function DashboardPage() {
  const { user } = useAuth();

  // TODO: Fetch real data from Firestore
  const stats = {
    lessonsCompleted: 0,
    exercisesCompleted: 0,
    totalTime: 0,
    currentStreak: 0,
    weeklyGoal: 5,
    weeklyProgress: 0,
  };

  const quickActions = [
    {
      title: "Chat with Tutor",
      description: "Ask questions in Tigrinya or English",
      href: "/chat",
      icon: MessageSquare,
      color: "bg-blue-500",
    },
    {
      title: "Browse Lessons",
      description: "Explore curriculum-aligned content",
      href: "/lessons",
      icon: BookOpen,
      color: "bg-green-500",
    },
    {
      title: "View Progress",
      description: "Track your learning journey",
      href: "/lessons",
      icon: TrendingUp,
      color: "bg-cyan-500",
    },
  ];

  return (
    <AppShell title="Dashboard">
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6 border">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                ሰላም! Welcome back{user?.email ? `, ${user.email.split("@")[0]}` : ""}
              </h2>
              <p className="text-muted-foreground mt-1">
                Continue your learning journey with {siteConfig.name}
              </p>
            </div>
            <GraduationCap className="h-12 w-12 text-primary opacity-50" />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Lessons Completed"
            value={stats.lessonsCompleted}
            description="Keep going!"
            icon={BookOpen}
          />
          <StatsCard
            title="Exercises Done"
            value={stats.exercisesCompleted}
            description="Practice makes perfect"
            icon={Target}
          />
          <StatsCard
            title="Time Learning"
            value={`${stats.totalTime}h`}
            description="This week"
            icon={Clock}
          />
          <StatsCard
            title="Current Streak"
            value={`${stats.currentStreak} days`}
            description="Don't break it!"
            icon={Flame}
          />
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {quickActions.map((action) => (
              <Link key={action.href} href={action.href}>
                <Card className="h-full transition-all hover:shadow-md hover:border-primary/50 cursor-pointer">
                  <CardHeader className="pb-2">
                    <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center mb-2`}>
                      <action.icon className="h-5 w-5 text-white" />
                    </div>
                    <CardTitle className="text-lg">{action.title}</CardTitle>
                    <CardDescription>{action.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-primary">
                      <span>Get started</span>
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Subjects Overview */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Subjects</h3>
          <div className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {siteConfig.subjects.map((subject) => (
              <Link
                key={subject.id}
                href={`/lessons?subject=${subject.id}`}
                className="flex flex-col items-center p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
              >
                <span className="text-2xl mb-2">📚</span>
                <span className="text-sm font-medium text-center">{subject.name}</span>
                <span className="text-xs text-muted-foreground">{subject.nameTi}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Your learning activity will appear here
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>No recent activity yet</p>
              <p className="text-sm">Start a lesson to track your progress!</p>
              <Button asChild className="mt-4">
                <Link href="/lessons">Browse Lessons</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
