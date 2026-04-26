import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getDatabase, Database } from 'firebase/database';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
  // Only include databaseURL when set — an empty/missing value causes
  // "Invalid Firebase Database URL" at runtime.
  ...(process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL
    ? { databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL }
    : {}),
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
export const db: Database | null = process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL
  ? getDatabase(firebaseApp)
  : null;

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
