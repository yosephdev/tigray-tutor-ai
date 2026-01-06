/**
 * Firestore Service
 * 
 * CRUD operations for all collections.
 * Designed for NGO simplicity and auditability.
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  serverTimestamp,
} from "firebase/firestore";
import { getDb } from "@/lib/firebase";
import type {
  User,
  CreateUserData,
  Lesson,
  CreateLessonData,
  Interaction,
  CreateInteractionData,
  Feedback,
  CreateFeedbackData,
  Progress,
  AdminStats,
  TeacherStats,
  UserRole,
  Subject,
  GradeLevel,
} from "./models";

// ============================================
// USER OPERATIONS
// ============================================

export const userService = {
  async create(data: CreateUserData): Promise<User> {
    const userRef = doc(getDb(), "users", data.uid);
    const now = new Date();
    
    const user: User = {
      uid: data.uid,
      email: data.email,
      fullName: data.fullName || "",
      role: data.role || "student",
      language: data.language || "ti",
      grade: data.grade,
      isActive: true,
      createdAt: now,
      lastLogin: now,
    };
    
    await setDoc(userRef, {
      ...user,
      createdAt: serverTimestamp(),
      lastLogin: serverTimestamp(),
    });
    
    return user;
  },

  async getById(uid: string): Promise<User | null> {
    const userRef = doc(getDb(), "users", uid);
    const snapshot = await getDoc(userRef);
    
    if (!snapshot.exists()) return null;
    
    const data = snapshot.data();
    return {
      ...data,
      createdAt: data.createdAt?.toDate() || new Date(),
      lastLogin: data.lastLogin?.toDate() || new Date(),
    } as User;
  },

  async updateLastLogin(uid: string): Promise<void> {
    const userRef = doc(getDb(), "users", uid);
    await updateDoc(userRef, { lastLogin: serverTimestamp() });
  },

  async updateRole(uid: string, role: UserRole): Promise<void> {
    const userRef = doc(getDb(), "users", uid);
    await updateDoc(userRef, { role });
  },

  async setActive(uid: string, isActive: boolean): Promise<void> {
    const userRef = doc(getDb(), "users", uid);
    await updateDoc(userRef, { isActive });
  },

  async getAllByRole(role: UserRole): Promise<User[]> {
    const q = query(
      collection(getDb(), "users"),
      where("role", "==", role),
      where("isActive", "==", true),
      orderBy("createdAt", "desc")
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        ...data,
        createdAt: data.createdAt?.toDate() || new Date(),
        lastLogin: data.lastLogin?.toDate() || new Date(),
      } as User;
    });
  },

  async getAll(): Promise<User[]> {
    const q = query(collection(getDb(), "users"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        ...data,
        createdAt: data.createdAt?.toDate() || new Date(),
        lastLogin: data.lastLogin?.toDate() || new Date(),
      } as User;
    });
  },
};

// ============================================
// LESSON OPERATIONS
// ============================================

export const lessonService = {
  async create(data: CreateLessonData): Promise<Lesson> {
    const lessonRef = doc(collection(getDb(), "lessons"));
    const now = new Date();
    
    const lesson: Lesson = {
      id: lessonRef.id,
      title: data.title,
      titleTi: data.titleTi,
      subject: data.subject,
      grade: data.grade,
      language: data.language || "ti",
      description: data.description,
      descriptionTi: data.descriptionTi,
      contentType: data.contentType,
      fileUrl: data.fileUrl || null,
      textContent: data.textContent || null,
      createdBy: data.createdBy,
      aiUsable: data.aiUsable ?? true,
      status: "draft",
      createdAt: now,
      updatedAt: now,
    };
    
    await setDoc(lessonRef, {
      ...lesson,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    
    return lesson;
  },

  async getById(id: string): Promise<Lesson | null> {
    const lessonRef = doc(getDb(), "lessons", id);
    const snapshot = await getDoc(lessonRef);
    
    if (!snapshot.exists()) return null;
    
    const data = snapshot.data();
    return {
      ...data,
      id: snapshot.id,
      createdAt: data.createdAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    } as Lesson;
  },

  async getByTeacher(teacherId: string): Promise<Lesson[]> {
    const q = query(
      collection(getDb(), "lessons"),
      where("createdBy", "==", teacherId),
      orderBy("createdAt", "desc")
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
      } as Lesson;
    });
  },

  async getPublished(filters?: { subject?: Subject; grade?: GradeLevel }): Promise<Lesson[]> {
    let q = query(
      collection(getDb(), "lessons"),
      where("status", "==", "published"),
      orderBy("createdAt", "desc")
    );
    
    const snapshot = await getDocs(q);
    let lessons = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
      } as Lesson;
    });
    
    // Client-side filtering for compound queries
    if (filters?.subject) {
      lessons = lessons.filter((l) => l.subject === filters.subject);
    }
    if (filters?.grade) {
      lessons = lessons.filter((l) => l.grade === filters.grade);
    }
    
    return lessons;
  },

  async publish(id: string): Promise<void> {
    const lessonRef = doc(getDb(), "lessons", id);
    await updateDoc(lessonRef, {
      status: "published",
      updatedAt: serverTimestamp(),
    });
  },

  async update(id: string, data: Partial<Lesson>): Promise<void> {
    const lessonRef = doc(getDb(), "lessons", id);
    await updateDoc(lessonRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
  },
};

// ============================================
// INTERACTION OPERATIONS
// ============================================

export const interactionService = {
  async create(data: CreateInteractionData): Promise<Interaction> {
    const interactionRef = doc(collection(getDb(), "interactions"));
    
    const interaction: Interaction = {
      id: interactionRef.id,
      userId: data.userId,
      lessonId: data.lessonId || null,
      question: data.question,
      aiResponse: data.aiResponse,
      language: data.language || "ti",
      createdAt: new Date(),
      flagged: false,
    };
    
    await setDoc(interactionRef, {
      ...interaction,
      createdAt: serverTimestamp(),
    });
    
    return interaction;
  },

  async getByUser(userId: string, limitCount = 50): Promise<Interaction[]> {
    const q = query(
      collection(getDb(), "interactions"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        createdAt: data.createdAt?.toDate() || new Date(),
      } as Interaction;
    });
  },

  async getFlagged(): Promise<Interaction[]> {
    const q = query(
      collection(getDb(), "interactions"),
      where("flagged", "==", true),
      orderBy("createdAt", "desc")
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        createdAt: data.createdAt?.toDate() || new Date(),
      } as Interaction;
    });
  },

  async flag(id: string): Promise<void> {
    const interactionRef = doc(getDb(), "interactions", id);
    await updateDoc(interactionRef, { flagged: true });
  },

  async unflag(id: string): Promise<void> {
    const interactionRef = doc(getDb(), "interactions", id);
    await updateDoc(interactionRef, { flagged: false });
  },

  async getRecent(limitCount = 100): Promise<Interaction[]> {
    const q = query(
      collection(getDb(), "interactions"),
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        createdAt: data.createdAt?.toDate() || new Date(),
      } as Interaction;
    });
  },
};

// ============================================
// FEEDBACK OPERATIONS
// ============================================

export const feedbackService = {
  async create(data: CreateFeedbackData): Promise<Feedback> {
    const feedbackRef = doc(collection(getDb(), "feedback"));
    
    const feedback: Feedback = {
      id: feedbackRef.id,
      interactionId: data.interactionId,
      teacherId: data.teacherId,
      issueType: data.issueType,
      comment: data.comment,
      resolved: false,
      createdAt: new Date(),
    };
    
    await setDoc(feedbackRef, {
      ...feedback,
      createdAt: serverTimestamp(),
    });
    
    // Also flag the interaction
    await interactionService.flag(data.interactionId);
    
    return feedback;
  },

  async getByTeacher(teacherId: string): Promise<Feedback[]> {
    const q = query(
      collection(getDb(), "feedback"),
      where("teacherId", "==", teacherId),
      orderBy("createdAt", "desc")
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        createdAt: data.createdAt?.toDate() || new Date(),
        resolvedAt: data.resolvedAt?.toDate(),
      } as Feedback;
    });
  },

  async getPending(): Promise<Feedback[]> {
    const q = query(
      collection(getDb(), "feedback"),
      where("resolved", "==", false),
      orderBy("createdAt", "desc")
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        createdAt: data.createdAt?.toDate() || new Date(),
      } as Feedback;
    });
  },

  async resolve(id: string): Promise<void> {
    const feedbackRef = doc(getDb(), "feedback", id);
    await updateDoc(feedbackRef, {
      resolved: true,
      resolvedAt: serverTimestamp(),
    });
  },
};

// ============================================
// STATS OPERATIONS
// ============================================

export const statsService = {
  async getAdminStats(): Promise<AdminStats> {
    // Get user counts
    const usersSnapshot = await getDocs(collection(getDb(), "users"));
    const users = usersSnapshot.docs.map((d) => d.data());
    
    const totalStudents = users.filter((u) => u.role === "student" && u.isActive).length;
    const totalTeachers = users.filter((u) => u.role === "teacher" && u.isActive).length;
    
    // Active users (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const activeUsers = users.filter(
      (u) => u.isActive && u.lastLogin?.toDate() > thirtyDaysAgo
    ).length;
    
    // Get interactions
    const interactionsSnapshot = await getDocs(collection(getDb(), "interactions"));
    const interactions = interactionsSnapshot.docs.map((d) => d.data());
    const totalInteractions = interactions.length;
    
    // This month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    const interactionsThisMonth = interactions.filter(
      (i) => i.createdAt?.toDate() > startOfMonth
    ).length;
    
    // Flagged
    const flaggedInteractions = interactions.filter((i) => i.flagged).length;
    
    // Top subjects (from lessons)
    const lessonsSnapshot = await getDocs(collection(getDb(), "lessons"));
    const lessons = lessonsSnapshot.docs.map((d) => d.data());
    const subjectCounts: Record<string, number> = {};
    lessons.forEach((l) => {
      subjectCounts[l.subject] = (subjectCounts[l.subject] || 0) + 1;
    });
    const topSubjects = Object.entries(subjectCounts)
      .map(([subject, count]) => ({ subject: subject as Subject, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    
    return {
      totalStudents,
      totalTeachers,
      activeUsers,
      totalInteractions,
      interactionsThisMonth,
      topSubjects,
      flaggedInteractions,
    };
  },

  async getTeacherStats(teacherId: string): Promise<TeacherStats> {
    // Get lessons by teacher
    const lessonsSnapshot = await getDocs(
      query(collection(getDb(), "lessons"), where("createdBy", "==", teacherId))
    );
    const lessons = lessonsSnapshot.docs.map((d) => d.data());
    
    const uploadedLessons = lessons.length;
    const publishedLessons = lessons.filter((l) => l.status === "published").length;
    
    // Get pending feedback
    const feedbackSnapshot = await getDocs(
      query(
        collection(getDb(), "feedback"),
        where("teacherId", "==", teacherId),
        where("resolved", "==", false)
      )
    );
    const pendingFeedback = feedbackSnapshot.size;
    
    // Student questions this week
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const interactionsSnapshot = await getDocs(collection(getDb(), "interactions"));
    const studentQuestionsThisWeek = interactionsSnapshot.docs.filter(
      (d) => d.data().createdAt?.toDate() > weekAgo
    ).length;
    
    return {
      assignedStudents: 0, // TODO: Implement class assignments
      uploadedLessons,
      publishedLessons,
      studentQuestionsThisWeek,
      pendingFeedback,
    };
  },
};
