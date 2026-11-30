'use client';
import { useState } from 'react';
import Link from '@/components/LocaleLink';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from './AuthProvider';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signIn, signInWithGoogle } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await signIn(email, password);
      toast.success('Successfully signed in!');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.message || 'Failed to sign in');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      toast.success('Successfully signed in with Google!');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.message || 'Failed to sign in with Google');
    }
  };

  return (
    <Card className="mx-auto w-full max-w-md overflow-hidden border-emerald-900/10 bg-white/90 shadow-2xl shadow-emerald-950/10 backdrop-blur dark:border-emerald-100/10 dark:bg-gray-900/90">
      <CardHeader className="border-b border-emerald-900/10 bg-gradient-to-br from-emerald-50 to-cyan-50/60 p-7 dark:border-emerald-100/10 dark:from-emerald-950/40 dark:to-cyan-950/20">
        <CardTitle className="text-2xl font-black">Sign in to your learning space</CardTitle>
        <CardDescription>Enter your credentials to access Tigray Tutor</CardDescription>
      </CardHeader>
      <CardContent className="p-7">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link href="/auth/forgot-password">
                <Button variant="link" className="px-0">
                  Forgot Password?
                </Button>
              </Link>
            </div>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="w-full shadow-lg shadow-emerald-200 dark:shadow-none" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign In'}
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
        <Button variant="outline" className="w-full border-emerald-900/15 hover:border-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/30" onClick={handleGoogleSignIn}>
          Sign in with Google
        </Button>
      </CardContent>
    </Card>
  );
}
