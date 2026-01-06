"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCard } from "@/components/shared/StatsCard";
import { siteConfig } from "@/config/site";
import {
  BookOpen,
  Target,
  Clock,
  Flame,
  TrendingUp,
  Award,
} from "lucide-react";

/**
 * Progress Page
 * 
 * Displays learning progress, stats, and achievements.
 */
export default function ProgressPage() {
  // TODO: Fetch real progress data from Firestore
  const progress = {
    lessonsCompleted: 0,
    totalLessons: 100,
    exercisesCompleted: 0,
    totalExercises: 500,
    averageScore: 0,
    totalTimeMinutes: 0,
    currentStreak: 0,
    longestStreak: 0,
    level: 1,
    xp: 0,
    xpToNextLevel: 100,
  };

  const subjectProgress = siteConfig.subjects.map((subject) => ({
    ...subject,
    completed: 0,
    total: 12,
    percentage: 0,
  }));

  return (
    <AppShell title="Progress">
      <div className="space-y-6">
        {/* Overview Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Lessons Completed"
            value={`${progress.lessonsCompleted}/${progress.totalLessons}`}
            description={`${Math.round((progress.lessonsCompleted / progress.totalLessons) * 100)}% complete`}
            icon={BookOpen}
          />
          <StatsCard
            title="Exercises Done"
            value={progress.exercisesCompleted}
            description="Total exercises completed"
            icon={Target}
          />
          <StatsCard
            title="Average Score"
            value={`${progress.averageScore}%`}
            description="Across all exercises"
            icon={TrendingUp}
          />
          <StatsCard
            title="Learning Streak"
            value={`${progress.currentStreak} days`}
            description={`Best: ${progress.longestStreak} days`}
            icon={Flame}
          />
        </div>

        {/* Level Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              Level {progress.level}
            </CardTitle>
            <CardDescription>
              {progress.xp} / {progress.xpToNextLevel} XP to next level
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full bg-muted rounded-full h-3">
              <div
                className="bg-primary h-3 rounded-full transition-all"
                style={{
                  width: `${(progress.xp / progress.xpToNextLevel) * 100}%`,
                }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Subject Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Subject Progress</CardTitle>
            <CardDescription>
              Track your progress across all subjects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjectProgress.map((subject) => (
                <div key={subject.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{subject.name}</span>
                      <span className="text-xs text-muted-foreground">
                        ({subject.nameTi})
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {subject.completed}/{subject.total} lessons
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${subject.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Time Spent */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Time Learning
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <p className="text-4xl font-bold">
                {Math.floor(progress.totalTimeMinutes / 60)}h {progress.totalTimeMinutes % 60}m
              </p>
              <p className="text-muted-foreground mt-2">Total time spent learning</p>
            </div>
          </CardContent>
        </Card>

        {/* Empty state for no progress */}
        {progress.lessonsCompleted === 0 && (
          <Card className="bg-muted/50 border-dashed">
            <CardContent className="p-8 text-center">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">Start Your Journey</h3>
              <p className="text-muted-foreground">
                Complete lessons and exercises to track your progress here!
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
