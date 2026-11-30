"use client";

import React, { useState, useMemo } from "react";
import Link from "@/components/LocaleLink";
import {
  Search,
  BookOpen,
  Clock,
  CheckCircle2,
  Play,
  Lock,
  Filter,
  ChevronRight,
  Calculator,
  Languages,
  FlaskConical,
  Globe,
  BookText,
  Scale,
  TrendingUp,
  ArrowLeft,
} from "lucide-react";
import ProgressTracker from "@/components/ProgressTracker";

// ─── Types ─────────────────────────────────────────────────────────────────────
interface Lesson {
  id: string;
  title: string;
  titleTi: string;
  subject: string;
  grade: number;
  duration: string;
  progress: number; // 0-100
  locked: boolean;
  description: string;
}

// ─── Mock data ──────────────────────────────────────────────────────────────────
const LESSONS: Lesson[] = [
  { id: "1", title: "Introduction to Algebra", titleTi: "ኣልጀብራ መእተዊ", subject: "mathematics", grade: 8, duration: "25 min", progress: 100, locked: false, description: "Variables, expressions, and simple equations." },
  { id: "2", title: "Quadratic Equations", titleTi: "ኳድራቲክ ናይ ምቅምቃም", subject: "mathematics", grade: 9, duration: "35 min", progress: 60, locked: false, description: "Solve quadratic equations by factoring and the quadratic formula." },
  { id: "3", title: "Geometry: Circles", titleTi: "ዲዛይን: ክብቢ", subject: "mathematics", grade: 10, duration: "30 min", progress: 0, locked: false, description: "Properties, area, and circumference of circles." },
  { id: "4", title: "Trigonometry Basics", titleTi: "ትሪጎኖሜትሪ", subject: "mathematics", grade: 11, duration: "40 min", progress: 0, locked: true, description: "Sine, cosine, and tangent ratios." },
  { id: "5", title: "Photosynthesis", titleTi: "ፎቶሲንተሲስ", subject: "science", grade: 7, duration: "20 min", progress: 100, locked: false, description: "How plants convert sunlight into energy." },
  { id: "6", title: "Cell Division", titleTi: "ምምቅቃል ሴል", subject: "science", grade: 9, duration: "28 min", progress: 40, locked: false, description: "Mitosis and meiosis explained step by step." },
  { id: "7", title: "Newton's Laws of Motion", titleTi: "ሕጊ ሞሽን ኒውተን", subject: "science", grade: 10, duration: "32 min", progress: 0, locked: false, description: "The three fundamental laws of classical mechanics." },
  { id: "8", title: "Reading Comprehension", titleTi: "ምርዳእ ምንባብ", subject: "english", grade: 6, duration: "18 min", progress: 100, locked: false, description: "Improve reading speed and comprehension skills." },
  { id: "9", title: "Essay Writing", titleTi: "ምጽሓፍ ጽሑፍ", subject: "english", grade: 10, duration: "45 min", progress: 75, locked: false, description: "Structure, argumentation, and style in academic writing." },
  { id: "10", title: "Tigrinya Grammar", titleTi: "ሰዋስው ትግርኛ", subject: "tigrinya", grade: 5, duration: "22 min", progress: 90, locked: false, description: "Verb conjugation and sentence structure in Tigrinya." },
  { id: "11", title: "The Kingdom of Aksum", titleTi: "መንግስቲ ኣኽሱም", subject: "social-studies", grade: 8, duration: "26 min", progress: 0, locked: false, description: "Trade, coins, and the great stelae of ancient Aksum in Tigray." },
  { id: "12", title: "Rights and Responsibilities", titleTi: "መሰላትን ግቡኣትን", subject: "civics", grade: 11, duration: "35 min", progress: 0, locked: true, description: "Human rights, civic duties, and how communities make decisions together." },
];

const SUBJECTS = [
  { id: "all", label: "All Subjects", icon: BookOpen },
  { id: "mathematics", label: "Mathematics", icon: Calculator },
  { id: "science", label: "Science", icon: FlaskConical },
  { id: "english", label: "English", icon: Languages },
  { id: "tigrinya", label: "Tigrinya", icon: BookText },
  { id: "social-studies", label: "Social Studies", icon: Globe },
  { id: "civics", label: "Civics", icon: Scale },
];

const GRADES = ["All", ...Array.from({ length: 12 }, (_, i) => String(i + 1))];

// ─── Subject icon colour map ─────────────────────────────────────────────────
const SUBJECT_COLORS: Record<string, string> = {
  mathematics: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
  science: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
  english: "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400",
  tigrinya: "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400",
  "social-studies": "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
  civics: "bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400",
};

function SubjectIcon({ subject }: { subject: string }) {
  const map: Record<string, React.ElementType> = {
    mathematics: Calculator,
    science: FlaskConical,
    english: Languages,
    tigrinya: BookText,
    "social-studies": Globe,
    civics: Scale,
  };
  const Icon = map[subject] ?? BookOpen;
  const color = SUBJECT_COLORS[subject] ?? "bg-gray-100 text-gray-600";
  return (
    <div className={`h-10 w-10 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
      <Icon className="h-5 w-5" />
    </div>
  );
}

// ─── Lesson Card ──────────────────────────────────────────────────────────────
function LessonCard({ lesson }: { lesson: Lesson }) {
  const isComplete = lesson.progress === 100;
  const isStarted = lesson.progress > 0 && lesson.progress < 100;

  return (
    <div
      className={`group rounded-2xl border bg-white dark:bg-gray-900 overflow-hidden transition-all duration-300 ${
        lesson.locked
          ? "border-gray-100 dark:border-gray-800 opacity-70"
          : "border-gray-100 dark:border-gray-800 hover:shadow-lg hover:-translate-y-0.5"
      }`}
    >
      <div className="p-5">
        <div className="flex items-start gap-3 mb-3">
          <SubjectIcon subject={lesson.subject} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xs font-medium text-gray-400 dark:text-gray-500">
                Grade {lesson.grade}
              </span>
              {isComplete && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400">
                  <CheckCircle2 className="h-3 w-3" /> Complete
                </span>
              )}
              {lesson.locked && (
                <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                  <Lock className="h-3 w-3" /> Locked
                </span>
              )}
            </div>
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white leading-snug">
              {lesson.title}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 italic">
              {lesson.titleTi}
            </p>
          </div>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 leading-relaxed">
          {lesson.description}
        </p>

        {/* Progress bar */}
        {!lesson.locked && lesson.progress > 0 && (
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-400">Progress</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                {lesson.progress}%
              </span>
            </div>
            <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  isComplete ? "bg-green-500" : "bg-emerald-600"
                }`}
                style={{ width: `${lesson.progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Clock className="h-3.5 w-3.5" /> {lesson.duration}
          </span>

          {lesson.locked ? (
            <span className="text-xs text-gray-400 px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-800">
              Sign up to unlock
            </span>
          ) : (
            <Link
              href={`/auth/signup?lesson=${lesson.id}`}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                isComplete
                  ? "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 hover:bg-green-100"
                  : isStarted
                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                  : "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/50"
              }`}
            >
              {isComplete ? (
                <><CheckCircle2 className="h-3.5 w-3.5" /> Review</>
              ) : isStarted ? (
                <><Play className="h-3.5 w-3.5" /> Continue</>
              ) : (
                <><Play className="h-3.5 w-3.5" /> Start</>
              )}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function LessonsPage() {
  const [subject, setSubject] = useState("all");
  const [grade, setGrade] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return LESSONS.filter((l) => {
      const matchSubject = subject === "all" || l.subject === subject;
      const matchGrade = grade === "All" || l.grade === Number(grade);
      const matchSearch =
        !search ||
        l.title.toLowerCase().includes(search.toLowerCase()) ||
        l.titleTi.includes(search);
      return matchSubject && matchGrade && matchSearch;
    });
  }, [subject, grade, search]);

  // Continue learning = started but not complete
  const inProgress = LESSONS.filter(
    (l) => l.progress > 0 && l.progress < 100
  );

  const totalComplete = LESSONS.filter((l) => l.progress === 100).length;
  const overallProgress = Math.round((totalComplete / LESSONS.length) * 100);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_80%_0%,rgba(16,185,129,.08),transparent_26%),#f6faf8] dark:bg-[radial-gradient(circle_at_80%_0%,rgba(16,185,129,.07),transparent_26%),#07110f]">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link
            href="/"
            className="h-8 w-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Back"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-2 flex-1">
            <BookOpen className="h-5 w-5 text-emerald-600" />
            <h1 className="font-bold text-gray-900 dark:text-white">Lessons</h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <TrendingUp className="h-4 w-4 text-green-500" />
            <span>{totalComplete}/{LESSONS.length} complete</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Continue Learning */}
        {inProgress.length > 0 && (
          <section className="mb-10">
            <h2 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Play className="h-4 w-4 text-emerald-600" />
              Continue Learning
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {inProgress.map((lesson) => (
                <div
                  key={lesson.id}
                  className="flex items-center gap-4 bg-white dark:bg-gray-900 border border-emerald-100 dark:border-emerald-900/50 rounded-2xl p-4 hover:shadow-md transition"
                >
                  <SubjectIcon subject={lesson.subject} />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-gray-900 dark:text-white truncate">
                      {lesson.title}
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex-1 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 rounded-full"
                          style={{ width: `${lesson.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex-shrink-0">
                        {lesson.progress}%
                      </span>
                    </div>
                  </div>
                  <Link
                    href={`/auth/signup?lesson=${lesson.id}`}
                    className="flex-shrink-0 h-9 w-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700 transition"
                    aria-label={`Continue ${lesson.title}`}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Overall progress ring */}
        <div className="flex items-center gap-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5 mb-8">
          <ProgressTracker
            percentage={overallProgress}
            size={72}
            strokeWidth={7}
            label="Overall"
          />
          <div>
            <div className="font-bold text-gray-900 dark:text-white text-lg">
              {overallProgress}% Complete
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {totalComplete} of {LESSONS.length} lessons finished
            </div>
            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-1 text-sm text-emerald-600 dark:text-emerald-400 font-medium mt-1 hover:underline"
            >
              View full progress <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-4 mb-6 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="search"
              placeholder="Search lessons in English or ትግርኛ…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Search lessons"
            />
          </div>

          {/* Subject tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by subject">
            {SUBJECTS.map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={subject === s.id}
                  onClick={() => setSubject(s.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition ${
                    subject === s.id
                      ? "bg-emerald-600 text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* Grade select */}
          <div className="flex items-center gap-3">
            <Filter className="h-4 w-4 text-gray-400 flex-shrink-0" />
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="flex-1 sm:flex-none sm:w-44 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Filter by grade"
            >
              {GRADES.map((g) => (
                <option key={g} value={g}>
                  {g === "All" ? "All Grades" : `Grade ${g}`}
                </option>
              ))}
            </select>
            <span className="text-xs text-gray-400">
              {filtered.length} lesson{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {/* Lesson grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <BookOpen className="mx-auto h-12 w-12 mb-4 opacity-40" />
            <p className="font-medium">No lessons found</p>
            <p className="text-sm mt-1">Try a different search or filter</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
