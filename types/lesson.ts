/**
 * Lesson Types
 */

export interface Lesson {
  id: string;
  title: string;
  titleTi?: string; // Tigrinya title
  description: string;
  descriptionTi?: string;
  content: string;
  contentTi?: string;
  subject: string;
  grade: number;
  unit: number;
  chapter: number;
  duration: number; // in minutes
  difficulty: "beginner" | "intermediate" | "advanced";
  objectives: string[];
  prerequisites?: string[];
  resources?: LessonResource[];
  createdAt: Date;
  updatedAt: Date;
  publishedAt?: Date;
  status: "draft" | "published" | "archived";
}

export interface LessonResource {
  id: string;
  type: "pdf" | "video" | "audio" | "image" | "link";
  title: string;
  url: string;
  size?: number;
}

export interface LessonProgress {
  lessonId: string;
  userId: string;
  status: "not-started" | "in-progress" | "completed";
  progress: number; // 0-100
  timeSpent: number; // in seconds
  lastAccessedAt: Date;
  completedAt?: Date;
  score?: number;
  notes?: string;
}

export interface LessonFilter {
  subject?: string;
  grade?: number;
  difficulty?: string;
  status?: string;
  search?: string;
}
