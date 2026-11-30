'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { auth } from '@/lib/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  /** Resolves true when signed in, false when the page is redirecting to Google. */
  signInWithGoogle: () => Promise<boolean>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'Email or password is incorrect.',
  'auth/wrong-password': 'Email or password is incorrect.',
  'auth/user-not-found': 'No account found with this email. Please sign up first.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/email-already-in-use': 'An account with this email already exists. Please sign in instead.',
  'auth/weak-password': 'Password must be at least 8 characters long.',
  'auth/too-many-requests': 'Too many attempts. Please wait a few minutes and try again.',
  'auth/network-request-failed': 'Network error. Please check your internet connection and try again.',
  'auth/user-disabled': 'This account has been disabled. Please contact support@ternafit.org.',
  'auth/popup-closed-by-user': 'Google sign-in was closed before it finished.',
  'auth/cancelled-popup-request': 'Google sign-in was cancelled.',
  'auth/account-exists-with-different-credential':
    'This email is already registered with a password. Sign in with your password instead.',
  'auth/unauthorized-domain': 'Google sign-in is not enabled for this website yet. Please use email and password.',
  'auth/operation-not-allowed': 'This sign-in method is not enabled yet. Please contact support@ternafit.org.',
  'auth/invalid-api-key': 'Sign-in is temporarily unavailable. Please try again later.',
  'auth/api-key-not-valid.-please-pass-a-valid-api-key.': 'Sign-in is temporarily unavailable. Please try again later.',
};

/** Converts Firebase errors into short, student-friendly messages. */
function toFriendlyError(error: unknown): Error {
  if (error instanceof FirebaseError) {
    return new Error(AUTH_ERROR_MESSAGES[error.code] ?? 'Something went wrong. Please try again.');
  }
  return error instanceof Error ? error : new Error('Something went wrong. Please try again.');
}

function requireAuth() {
  if (!auth) throw new Error('Sign-in is temporarily unavailable. Please try again later.');
  return auth;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    // Completes a Google sign-in that fell back to a full-page redirect.
    getRedirectResult(auth).catch((error) => console.error('Google redirect sign-in failed:', error));

    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });
  }, []);

  const run = async <T,>(fn: () => Promise<T>): Promise<T> => {
    try {
      return await fn();
    } catch (error) {
      throw toFriendlyError(error);
    }
  };

  const signIn = (email: string, password: string) =>
    run(async () => {
      await signInWithEmailAndPassword(requireAuth(), email.trim(), password);
    });

  const signUp = (email: string, password: string) =>
    run(async () => {
      await createUserWithEmailAndPassword(requireAuth(), email.trim(), password);
    });

  const signOut = () => run(() => firebaseSignOut(requireAuth()));

  const signInWithGoogle = () =>
    run(async () => {
      const firebaseAuth = requireAuth();
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      try {
        await signInWithPopup(firebaseAuth, provider);
        return true;
      } catch (error) {
        // Popups are often blocked on phones and in in-app browsers: use a redirect instead.
        if (
          error instanceof FirebaseError &&
          ['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment'].includes(error.code)
        ) {
          await signInWithRedirect(firebaseAuth, provider);
          return false;
        }
        throw error;
      }
    });

  const resetPassword = (email: string) =>
    run(() => sendPasswordResetEmail(requireAuth(), email.trim()));

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, signInWithGoogle, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
