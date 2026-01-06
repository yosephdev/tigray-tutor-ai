/**
 * User Types
 */

export interface User {
  id: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: UserRole;
  grade?: number;
  createdAt: Date;
  updatedAt: Date;
  preferences: UserPreferences;
}

export type UserRole = "student" | "teacher" | "admin";

export interface UserPreferences {
  language: "en" | "ti" | "both";
  theme: "light" | "dark" | "system";
  notifications: boolean;
  offlineMode: boolean;
}

export interface UserProfile extends User {
  bio?: string;
  school?: string;
  subjects?: string[];
  completedLessons: number;
  totalScore: number;
  streak: number;
  lastActive: Date;
}
