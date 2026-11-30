import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getDatabase, Database } from 'firebase/database';
import { getStorage } from 'firebase/storage';

// Env values pasted into a hosting dashboard often carry a trailing newline
// (a hidden CRLF), which silently breaks Firebase Auth. Always trim them.
// NEXT_PUBLIC_* must be referenced literally so Next.js can inline them.
const clean = (value: string | undefined) => value?.trim() || undefined;

const databaseURL = clean(process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL);

const firebaseConfig = {
  apiKey: clean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY),
  authDomain: clean(process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN),
  projectId: clean(process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID),
  storageBucket: clean(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: clean(process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID),
  appId: clean(process.env.NEXT_PUBLIC_FIREBASE_APP_ID),
  measurementId: clean(process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID),
  // Only include databaseURL when set — an empty value causes
  // "Invalid Firebase Database URL" at runtime.
  ...(databaseURL ? { databaseURL } : {}),
};

function getFirebaseApp(): FirebaseApp {
  if (getApps().length > 0) return getApps()[0];
  return initializeApp(firebaseConfig);
}

export const firebaseApp = getFirebaseApp();
export const auth      = getAuth(firebaseApp);
export const firestore = getFirestore(firebaseApp);
export const storage   = getStorage(firebaseApp);

/**
 * Realtime Database — only available when NEXT_PUBLIC_FIREBASE_DATABASE_URL
 * is configured. Code that uses this must guard with `if (!db) return`.
 */
export const db: Database | null = databaseURL ? getDatabase(firebaseApp) : null;

/** Firestore getter used by lib/firestore/services.ts */
export function getDb(): Firestore {
  return getFirestore(getFirebaseApp());
}

export interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: number;
  type: 'text' | 'image';
  imageUrl?: string;
  error?: boolean;
}
