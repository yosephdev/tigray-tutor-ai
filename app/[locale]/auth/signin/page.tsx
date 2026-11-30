import { Metadata } from "next";
import Link from "@/components/LocaleLink";
import { LoginForm } from "@/components/auth/LoginForm";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Sign In – Tigray Tutor AI",
  description: "Sign in to your Tigray Tutor AI account to continue learning.",
};

export default function SignInPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[radial-gradient(circle_at_15%_10%,rgba(16,185,129,.18),transparent_28%),radial-gradient(circle_at_90%_85%,rgba(6,182,212,.16),transparent_30%),#f6faf8] dark:bg-[radial-gradient(circle_at_15%_10%,rgba(16,185,129,.1),transparent_28%),#07110f]">
      <Toaster position="top-center" toastOptions={{ duration: 3500 }} />

      {/* Top bar */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:shadow-emerald-300 transition-shadow">
            ት
          </div>
          <span className="font-bold text-gray-900 dark:text-white text-lg">
            Tigray Tutor
          </span>
        </Link>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Don&apos;t have an account?{" "}
          <Link
            href="/auth/signup"
            className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Sign up free
          </Link>
        </p>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-8">
          {/* Heading */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 text-white text-2xl shadow-lg mb-2">
              ት
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Welcome back
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              Sign in to continue your learning journey
            </p>
          </div>

          {/* Form card */}
          <LoginForm />

          {/* Footer note */}
          <p className="text-center text-xs text-gray-400 dark:text-gray-600">
            By signing in you agree to our{" "}
            <Link href="/terms" className="underline hover:text-gray-700 dark:hover:text-gray-300">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline hover:text-gray-700 dark:hover:text-gray-300">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </main>
    </div>
  );
}
