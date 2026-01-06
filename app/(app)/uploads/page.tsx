"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/EmptyState";
import Link from "next/link";
import { Upload, FileText, Trash2, Eye } from "lucide-react";
import { useState, useRef } from "react";
import { toast } from "react-hot-toast";

/**
 * Uploads Page
 * 
 * Manage uploaded PDF materials.
 */
export default function UploadsPage() {
  const [uploads, setUploads] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("Please select a PDF file");
      return;
    }

    setIsUploading(true);
    try {
      // TODO: Upload to Firebase Storage
      // TODO: Process PDF and extract content
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      const newUpload = {
        id: Date.now().toString(),
        name: file.name,
        size: file.size,
        uploadedAt: new Date(),
      };
      
      setUploads([...uploads, newUpload]);
      toast.success("PDF uploaded successfully!");
    } catch (error) {
      toast.error("Failed to upload PDF");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this upload?")) {
      setUploads(uploads.filter((u) => u.id !== id));
      toast.success("Upload deleted");
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <AppShell title="Uploads">
      <div className="space-y-6">
        {/* Upload Button */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Upload PDF Materials</h3>
                <p className="text-sm text-muted-foreground">
                  Upload textbooks, notes, or worksheets for the AI to analyze
                </p>
              </div>
              <div>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleUpload}
                  ref={fileInputRef}
                  className="hidden"
                />
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {isUploading ? "Uploading..." : "Upload PDF"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Uploads List */}
        {uploads.length === 0 ? (
          <EmptyState
            icon={<FileText className="h-6 w-6 text-muted-foreground" />}
            title="No uploads yet"
            description="Upload PDF materials to get AI-powered help with your textbooks and notes"
            action={{
              label: "Upload PDF",
              onClick: () => fileInputRef.current?.click(),
            }}
          />
        ) : (
          <div className="space-y-3">
            {uploads.map((upload) => (
              <Card key={upload.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-red-600 dark:text-red-400" />
                      </div>
                      <div>
                        <p className="font-medium">{upload.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatFileSize(upload.size)} • Uploaded{" "}
                          {new Date(upload.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(upload.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Tips */}
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-base">Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Upload textbook chapters to get explanations in Tigrinya</li>
              <li>• Share worksheets to get step-by-step solutions</li>
              <li>• Ask the AI tutor questions about uploaded content</li>
              <li>• Maximum file size: 10MB per PDF</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
