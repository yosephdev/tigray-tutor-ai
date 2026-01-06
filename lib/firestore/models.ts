/**
 * Firestore Data Models
 * 
 * Production-ready, NGO-safe data structures.
 * Design goals:
 * - Simple & auditable
 * - Role-based access
 * - Cheap to run
 * - Easy to explain to non-tech partners
 */

// ============================================
// USER MODEL
// Collection: users/{uid}
// ============================================

export type UserRole = "student" | "teacher" | "admin";
export type SupportedLanguage = "ti" | "en";
export type GradeLevel = "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12";

export interface User {
  uid: string;
  role: UserRole;
  fullName: string;
  email: string;
  language: SupportedLanguage;
  grade?: GradeLevel; // Only for students
  organizationId?: string; // Future: link to school/NGO
  isActive: boolean; // No deletes - audit trail
  createdAt: Date;
  lastLogin: Date;
}

export interface CreateUserData {
  uid: string;
  email: string;
  fullName?: string;
  role?: UserRole;
  language?: SupportedLanguage;
  grade?: GradeLevel;
}

// ============================================
// LESSON MODEL
// Collection: lessons/{lessonId}
// Teacher-owned content
// ============================================

export type Subject = "Math" | "Science" | "History" | "Language" | "Civics" | "English";
export type ContentType = "pdf" | "text";
export type LessonStatus = "draft" | "published";

export interface Lesson {
  id: string;
  title: string;
  titleTi?: string; // Tigrinya title
  subject: Subject;
  grade: GradeLevel;
  language: SupportedLanguage;
  description: string;
  descriptionTi?: string;
  contentType: ContentType;
  fileUrl: string | null; // For PDFs
  textContent: string | null; // For text lessons
  createdBy: string; // Teacher UID
  aiUsable: boolean; // Can AI reference this content?
  status: LessonStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateLessonData {
  title: string;
  titleTi?: string;
  subject: Subject;
  grade: GradeLevel;
  language?: SupportedLanguage;
  description: string;
  descriptionTi?: string;
  contentType: ContentType;
  fileUrl?: string;
  textContent?: string;
  createdBy: string;
  aiUsable?: boolean;
}

// ============================================
// INTERACTION MODEL
// Collection: interactions/{interactionId}
// AI tutor usage tracking
// ============================================

export interface Interaction {
  id: string;
  userId: string;
  lessonId: string | null; // Optional context
  question: string;
  aiResponse: string;
  language: SupportedLanguage;
  createdAt: Date;
  flagged: boolean; // Marked for review
}

export interface CreateInteractionData {
  userId: string;
  lessonId?: string;
  question: string;
  aiResponse: string;
  language?: SupportedLanguage;
}

// ============================================
// FEEDBACK MODEL
// Collection: feedback/{feedbackId}
// Teacher oversight of AI responses
// ============================================

export type FeedbackIssueType = "incorrect" | "unclear" | "inappropriate";

export interface Feedback {
  id: string;
  interactionId: string;
  teacherId: string;
  issueType: FeedbackIssueType;
  comment: string;
  resolved: boolean;
  createdAt: Date;
  resolvedAt?: Date;
}

export interface CreateFeedbackData {
  interactionId: string;
  teacherId: string;
  issueType: FeedbackIssueType;
  comment: string;
}

// ============================================
// PROGRESS MODEL
// Collection: progress/{progressId}
// Lightweight tracking - NO GRADES
// ============================================

export interface Progress {
  id: string;
  oderId: string;
  subject: Subject;
  lessonId: string;
  activityCount: number;
  lastActive: Date;
}

// ============================================
// ORGANIZATION MODEL
// Collection: organizations/{orgId}
// Future-proofing for schools/NGOs
// ============================================

export type OrganizationType = "NGO" | "school" | "community";

export interface Organization {
  id: string;
  name: string;
  type: OrganizationType;
  active: boolean;
  createdAt: Date;
}

// ============================================
// DASHBOARD STATS (computed, not stored)
// ============================================

export interface AdminStats {
  totalStudents: number;
  totalTeachers: number;
  activeUsers: number; // Last 30 days
  totalInteractions: number;
  interactionsThisMonth: number;
  topSubjects: { subject: Subject; count: number }[];
  flaggedInteractions: number;
}

export interface TeacherStats {
  assignedStudents: number;
  uploadedLessons: number;
  publishedLessons: number;
  studentQuestionsThisWeek: number;
  pendingFeedback: number;
}

export interface StudentStats {
  lessonsViewed: number;
  questionsAsked: number;
  subjectsStudied: Subject[];
  currentStreak: number;
  lastActive: Date;
}
