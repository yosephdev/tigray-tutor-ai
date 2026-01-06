"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NoLessons } from "@/components/shared/EmptyState";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import {
  Search,
  Filter,
  BookOpen,
  Clock,
  BarChart,
  ChevronRight,
} from "lucide-react";

/**
 * Lessons Page
 * 
 * Browse and filter lessons by subject and grade.
 * Currently shows placeholder content until curriculum data is added.
 */
export default function LessonsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);

  // TODO: Fetch from Firestore
  const lessons: any[] = [];

  const filteredLessons = lessons.filter((lesson) => {
    if (selectedSubject && lesson.subject !== selectedSubject) return false;
    if (selectedGrade && lesson.grade !== selectedGrade) return false;
    if (searchQuery && !lesson.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <AppShell title="Lessons">
      <div className="space-y-6">
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search lessons..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={selectedSubject || ""}
              onChange={(e) => setSelectedSubject(e.target.value || null)}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">All Subjects</option>
              {siteConfig.subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
            <select
              value={selectedGrade || ""}
              onChange={(e) => setSelectedGrade(e.target.value ? parseInt(e.target.value) : null)}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">All Grades</option>
              {siteConfig.grades.map((grade) => (
                <option key={grade.id} value={grade.id}>
                  {grade.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Subject Cards */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Browse by Subject</h3>
          <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {siteConfig.subjects.map((subject) => (
              <Card
                key={subject.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedSubject === subject.id ? "border-primary ring-2 ring-primary/20" : ""
                }`}
                onClick={() =>
                  setSelectedSubject(selectedSubject === subject.id ? null : subject.id)
                }
              >
                <CardContent className="p-4 text-center">
                  <div className="text-3xl mb-2">📚</div>
                  <p className="font-medium text-sm">{subject.name}</p>
                  <p className="text-xs text-muted-foreground">{subject.nameTi}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Lessons List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">
              {selectedSubject
                ? `${siteConfig.subjects.find((s) => s.id === selectedSubject)?.name} Lessons`
                : "All Lessons"}
            </h3>
            <span className="text-sm text-muted-foreground">
              {filteredLessons.length} lessons
            </span>
          </div>

          {filteredLessons.length === 0 ? (
            <NoLessons onAction={() => setSelectedSubject(null)} />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredLessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          )}
        </div>

        {/* Coming Soon Notice */}
        {lessons.length === 0 && (
          <Card className="bg-muted/50">
            <CardContent className="p-6 text-center">
              <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">Curriculum Coming Soon</h3>
              <p className="text-muted-foreground mb-4">
                We're working on adding Tigray curriculum-aligned lessons for all grades.
                In the meantime, try our AI Chat Tutor!
              </p>
              <Button asChild>
                <Link href="/chat">Chat with Tutor</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}

function LessonCard({ lesson }: { lesson: any }) {
  return (
    <Link href={`/lessons/${lesson.id}`}>
      <Card className="h-full hover:shadow-md transition-all hover:border-primary/50">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-base">{lesson.title}</CardTitle>
              <CardDescription className="line-clamp-2">
                {lesson.description}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{lesson.duration} min</span>
            </div>
            <div className="flex items-center gap-1">
              <BarChart className="h-3 w-3" />
              <span className="capitalize">{lesson.difficulty}</span>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4">
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
              Grade {lesson.grade}
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
