/**
 * Progress Types
 */

export interface UserProgress {
  userId: string;
  totalLessonsCompleted: number;
  totalExercisesCompleted: number;
  totalTimeSpent: number; // in seconds
  averageScore: number;
  currentStreak: number;
  longestStreak: number;
  lastActivityAt: Date;
  level: number;
  xp: number;
  badges: Badge[];
  subjectProgress: SubjectProgress[];
}

export interface SubjectProgress {
  subject: string;
  lessonsCompleted: number;
  totalLessons: number;
  exercisesCompleted: number;
  averageScore: number;
  lastAccessedAt: Date;
}

export interface Badge {
  id: string;
  name: string;
  nameTi?: string;
  description: string;
  icon: string;
  earnedAt: Date;
  type: "achievement" | "milestone" | "special";
}

export interface ActivityItem {
  id: string;
  userId: string;
  type: "lesson_started" | "lesson_completed" | "exercise_completed" | "badge_earned" | "streak";
  title: string;
  description?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
}

export interface DailyStats {
  date: string;
  lessonsCompleted: number;
  exercisesCompleted: number;
  timeSpent: number;
  score: number;
}

export interface WeeklyReport {
  userId: string;
  weekStart: Date;
  weekEnd: Date;
  dailyStats: DailyStats[];
  totalLessons: number;
  totalExercises: number;
  totalTime: number;
  averageScore: number;
  improvement: number; // percentage vs previous week
}
