'use client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from './AuthProvider';
import { toast } from 'react-hot-toast';
import { usePathname, useRouter } from 'next/navigation';

export function SignUpForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user, signUp, signInWithGoogle } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const locale = pathname.match(/^\/(en|ti)(?=\/|$)/)?.[1] ?? 'en';
  // When this form is shown by AuthGuard on a protected page, stay on that page.
  const goToApp = () => {
    if (pathname.includes('/auth/')) router.push(`/${locale}/dashboard`);
  };

  // Covers the Google redirect flow and already-signed-in visitors on /auth pages.
  useEffect(() => {
    if (user && pathname.includes('/auth/')) router.replace(`/${locale}/dashboard`);
  }, [user, pathname, locale, router]);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return re.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      toast.error('Password must be at least 8 characters long.');
      return;
    }
    
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);

    try {
      await signUp(email, password);
      toast.success('Account created successfully!');
      goToApp();
    } catch (error: any) {
      toast.error(error.message || 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      const signedIn = await signInWithGoogle();
      if (!signedIn) return;
      toast.success('Account created successfully with Google!');
      goToApp();
    } catch (error: any) {
      toast.error(error.message || 'Failed to sign up with Google');
    }
  };

  return (
    <Card className="mx-auto w-full max-w-md overflow-hidden border-emerald-900/10 bg-white/90 shadow-2xl shadow-emerald-950/10 backdrop-blur dark:border-emerald-100/10 dark:bg-gray-900/90">
      <CardHeader className="border-b border-emerald-900/10 bg-gradient-to-br from-emerald-50 to-cyan-50/60 p-7 dark:border-emerald-100/10 dark:from-emerald-950/40 dark:to-cyan-950/20">
        <CardTitle className="text-2xl font-black">Create your learning account</CardTitle>
        <CardDescription>Join Tigray Tutor to start learning</CardDescription>
      </CardHeader>
      <CardContent className="p-7">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="Repeat your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="w-full shadow-lg shadow-emerald-200 dark:shadow-none" disabled={isLoading}>
            {isLoading ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>
        <Button type="button" variant="outline" className="w-full border-emerald-900/15 hover:border-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/30" onClick={handleGoogleSignUp}>
          Sign up with Google
        </Button>
      </CardContent>
    </Card>
  );
}
