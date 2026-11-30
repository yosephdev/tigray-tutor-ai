'use client';
import { useAuth } from './AuthProvider';
import { LoginForm } from './LoginForm';
import { SignUpForm } from './SignUpForm';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const [showSignUp, setShowSignUp] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#f6faf8] dark:bg-[#07110f]">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 text-xl font-black text-white shadow-xl" lang="ti">ት</div><div className="h-1.5 w-32 overflow-hidden rounded-full bg-emerald-100 dark:bg-emerald-950"><div className="h-full w-1/2 animate-pulse rounded-full bg-emerald-500" /></div><p className="text-sm font-medium text-emerald-900/60 dark:text-emerald-100/60">Preparing your learning space…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_20%_10%,rgba(16,185,129,.16),transparent_30%),radial-gradient(circle_at_85%_80%,rgba(6,182,212,.14),transparent_30%),#f6faf8] px-4 py-12 dark:bg-[radial-gradient(circle_at_20%_10%,rgba(16,185,129,.1),transparent_30%),#07110f]">
        <div className="mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-md flex-col justify-center">
          {showSignUp ? <SignUpForm /> : <LoginForm />}
          <div className="text-center mt-4">
            <Button
              variant="link"
              onClick={() => setShowSignUp(!showSignUp)}
            >
              {showSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}