"use client";

import { useEffect, useState, useRef } from "react";
import Link from "@/components/LocaleLink";
import { useAuth } from "@/components/auth/AuthProvider";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  Upload,
  FileText,
  Trash2,
  GraduationCap,
  ChevronLeft,
  Plus,
  Book,
  Globe,
  Hash,
  CheckCircle,
  XCircle,
  Loader2,
} from "lucide-react";

interface LessonMaterial {
  id: string;
  title: string;
  subject: string;
  gradeLevel: number;
  language: "en" | "ti";
  uploadedAt: Date;
  fileUrl?: string;
  isActive: boolean;
}

/**
 * Teacher Materials Page
 * 
 * Allows teachers to:
 * - Upload new PDF materials
 * - View existing uploads
 * - Set subject, grade, language metadata
 * - Soft delete materials
 */
export default function TeacherMaterialsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [materials, setMaterials] = useState<LessonMaterial[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [showUploadForm, setShowUploadForm] = useState(false);
  
  // Upload form state
  const [uploadForm, setUploadForm] = useState({
    title: "",
    subject: "",
    gradeLevel: "5",
    language: "en" as "en" | "ti",
    file: null as File | null,
  });

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/signin");
      return;
    }
    // TODO: Fetch teacher's materials from Firestore
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#f6faf8] dark:bg-[#07110f]">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 text-lg font-black text-white shadow-xl" lang="ti">ት</div>
      </div>
    );
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadForm({ ...uploadForm, file });
      if (!uploadForm.title) {
        setUploadForm({ ...uploadForm, file, title: file.name.replace(".pdf", "") });
      }
    }
  };

  const handleUpload = async () => {
    if (!uploadForm.file || !uploadForm.title || !uploadForm.subject) {
      return;
    }

    setIsUploading(true);
    try {
      // TODO: Upload to Firebase Storage
      // TODO: Create lesson document in Firestore
      
      // Simulate upload for now
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      const newMaterial: LessonMaterial = {
        id: Date.now().toString(),
        title: uploadForm.title,
        subject: uploadForm.subject,
        gradeLevel: parseInt(uploadForm.gradeLevel),
        language: uploadForm.language,
        uploadedAt: new Date(),
        isActive: true,
      };
      
      setMaterials([newMaterial, ...materials]);
      setUploadForm({
        title: "",
        subject: "",
        gradeLevel: "5",
        language: "en",
        file: null,
      });
      setShowUploadForm(false);
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    // Soft delete - mark as inactive
    setMaterials(materials.map((m) => (m.id === id ? { ...m, isActive: false } : m)));
    // TODO: Update Firestore document
  };

  const subjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "Tigrinya",
    "History",
    "Geography",
    "Civics",
    "Economics",
  ];

  const grades = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_80%_0%,rgba(16,185,129,.09),transparent_28%),#f6faf8] dark:bg-[radial-gradient(circle_at_80%_0%,rgba(16,185,129,.08),transparent_28%),#07110f]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-emerald-900/10 bg-white/80 shadow-sm shadow-emerald-950/[.03] backdrop-blur-xl dark:border-emerald-100/10 dark:bg-[#07110f]/80">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/teacher" className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Teacher Dashboard</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-4">
              <Link href="/teacher/materials" className="text-sm text-primary font-medium">
                Materials
              </Link>
              <Link href="/teacher/students" className="text-sm hover:text-primary">
                Students
              </Link>
              <Link href="/teacher/feedback" className="text-sm hover:text-primary">
                Feedback
              </Link>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <Link href="/teacher" className="text-muted-foreground hover:text-foreground flex items-center gap-1">
            <ChevronLeft className="h-4 w-4" />
            Teacher
          </Link>
          <span className="text-muted-foreground">/</span>
          <span>Materials</span>
        </div>

        {/* Title */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Book className="h-8 w-8" />
              My Materials
            </h1>
            <p className="text-muted-foreground mt-1">
              Upload and manage your teaching content
            </p>
          </div>
          <Button onClick={() => setShowUploadForm(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Upload Material
          </Button>
        </div>

        {/* Upload Form Modal */}
        {showUploadForm && (
          <Card className="border-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Upload New Material
              </CardTitle>
              <CardDescription>
                Upload a PDF file with lesson content. Set metadata for search and filtering.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* File Upload */}
              <div>
                <Label>PDF File</Label>
                <div
                  className="mt-2 border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  {uploadForm.file ? (
                    <div className="flex items-center justify-center gap-2 text-green-600">
                      <CheckCircle className="h-5 w-5" />
                      <span>{uploadForm.file.name}</span>
                    </div>
                  ) : (
                    <div className="text-muted-foreground">
                      <FileText className="h-8 w-8 mx-auto mb-2" />
                      <p>Click to select a PDF file</p>
                      <p className="text-xs">Max size: 10MB</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Title */}
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={uploadForm.title}
                  onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                  placeholder="e.g., Introduction to Algebra"
                  className="mt-1"
                />
              </div>

              {/* Subject */}
              <div>
                <Label htmlFor="subject">Subject</Label>
                <select
                  id="subject"
                  value={uploadForm.subject}
                  onChange={(e) => setUploadForm({ ...uploadForm, subject: e.target.value })}
                  className="mt-1 w-full h-10 px-3 rounded-md border bg-background"
                >
                  <option value="">Select subject...</option>
                  {subjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Grade & Language */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="grade">Grade Level</Label>
                  <select
                    id="grade"
                    value={uploadForm.gradeLevel}
                    onChange={(e) => setUploadForm({ ...uploadForm, gradeLevel: e.target.value })}
                    className="mt-1 w-full h-10 px-3 rounded-md border bg-background"
                  >
                    {grades.map((g) => (
                      <option key={g} value={g}>
                        Grade {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="language">Language</Label>
                  <select
                    id="language"
                    value={uploadForm.language}
                    onChange={(e) =>
                      setUploadForm({ ...uploadForm, language: e.target.value as "en" | "ti" })
                    }
                    className="mt-1 w-full h-10 px-3 rounded-md border bg-background"
                  >
                    <option value="en">English</option>
                    <option value="ti">Tigrinya (ትግርኛ)</option>
                  </select>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowUploadForm(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleUpload}
                  disabled={!uploadForm.file || !uploadForm.title || !uploadForm.subject || isUploading}
                  className="flex-1"
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Materials List */}
        <Card>
          <CardHeader>
            <CardTitle>Uploaded Materials ({materials.filter((m) => m.isActive).length})</CardTitle>
            <CardDescription>Your lesson content available to students</CardDescription>
          </CardHeader>
          <CardContent>
            {materials.filter((m) => m.isActive).length === 0 ? (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">No materials yet</h3>
                <p className="text-muted-foreground mb-4">
                  Upload your first lesson to start helping students learn.
                </p>
                <Button onClick={() => setShowUploadForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Upload First Material
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {materials
                  .filter((m) => m.isActive)
                  .map((material) => (
                    <div
                      key={material.id}
                      className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-emerald-50 p-2.5 dark:bg-emerald-950/40">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium">{material.title}</h3>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                            <span className="flex items-center gap-1">
                              <Book className="h-3 w-3" />
                              {material.subject}
                            </span>
                            <span className="flex items-center gap-1">
                              <Hash className="h-3 w-3" />
                              Grade {material.gradeLevel}
                            </span>
                            <span className="flex items-center gap-1">
                              <Globe className="h-3 w-3" />
                              {material.language === "en" ? "English" : "ትግርኛ"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {material.uploadedAt.toLocaleDateString()}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:text-red-600 hover:bg-red-50"
                          onClick={() => handleDelete(material.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upload Tips */}
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4">
            <h3 className="font-medium text-blue-800 dark:text-blue-200 mb-2">
              📄 Upload Tips
            </h3>
            <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
              <li>• PDF files work best for preserving formatting</li>
              <li>• Use clear titles that describe the topic</li>
              <li>• Set correct grade level so students can find relevant content</li>
              <li>• Tigrinya content helps students learn in their native language</li>
              <li>• Materials are processed by AI to help answer student questions</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
