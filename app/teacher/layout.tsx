"use client";

import { AuthProvider } from "@/components/auth/AuthProvider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "sonner";

/**
 * Teacher Dashboard Layout
 * 
 * Wraps all /teacher/* pages with auth and theme providers.
 * Teacher role verification should be done at page level.
 */
export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        {children}
        <Toaster position="top-right" />
      </ThemeProvider>
    </AuthProvider>
  );
}
