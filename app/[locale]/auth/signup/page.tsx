import { Metadata } from "next";
import Link from "next/link";
import { SignUpForm } from "@/components/auth/SignUpForm";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Create Account – Tigray Tutor AI",
  description:
    "Create your free Tigray Tutor AI account and start learning today.",
};

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950 flex flex-col">
      <Toaster position="top-center" toastOptions={{ duration: 3500 }} />

      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:shadow-indigo-300 transition-shadow">
            ት
          </div>
          <span className="font-bold text-gray-900 dark:text-white text-lg">
            Tigray Tutor
          </span>
        </Link>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <Link
            href="/auth/signin"
            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-8">
          {/* Heading */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white text-2xl shadow-lg mb-2">
              ት
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Create your account
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              Join thousands of students learning with AI
            </p>
          </div>

          {/* Benefit pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "✓ Free forever",
              "✓ AI-powered tutoring",
              "✓ Works offline",
              "✓ Tigrinya & English",
            ].map((b) => (
              <span
                key={b}
                className="text-xs font-medium px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300"
              >
                {b}
              </span>
            ))}
          </div>

          {/* Form card */}
          <SignUpForm />

          {/* Footer note */}
          <p className="text-center text-xs text-gray-400 dark:text-gray-600">
            By creating an account you agree to our{" "}
            <Link
              href="/terms"
              className="underline hover:text-gray-700 dark:hover:text-gray-300"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="underline hover:text-gray-700 dark:hover:text-gray-300"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </main>
    </div>
  );
}
