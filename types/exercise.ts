/**
 * Exercise Types
 */

export interface Exercise {
  id: string;
  lessonId: string;
  title: string;
  titleTi?: string;
  type: ExerciseType;
  question: string;
  questionTi?: string;
  options?: ExerciseOption[];
  correctAnswer: string | string[];
  explanation: string;
  explanationTi?: string;
  difficulty: "easy" | "medium" | "hard";
  points: number;
  timeLimit?: number; // in seconds
  hints?: string[];
  tags: string[];
}

export type ExerciseType = 
  | "multiple-choice"
  | "true-false"
  | "fill-blank"
  | "matching"
  | "short-answer"
  | "essay";

export interface ExerciseOption {
  id: string;
  text: string;
  textTi?: string;
  isCorrect: boolean;
}

export interface ExerciseAttempt {
  id: string;
  exerciseId: string;
  userId: string;
  answer: string | string[];
  isCorrect: boolean;
  score: number;
  timeSpent: number;
  attemptedAt: Date;
  feedback?: string;
}

export interface ExerciseSet {
  id: string;
  lessonId: string;
  title: string;
  exercises: Exercise[];
  totalPoints: number;
  passingScore: number;
  timeLimit?: number;
}

export interface ExerciseResult {
  setId: string;
  userId: string;
  attempts: ExerciseAttempt[];
  totalScore: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  completedAt: Date;
  timeSpent: number;
}
