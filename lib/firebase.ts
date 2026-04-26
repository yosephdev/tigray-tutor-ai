import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
};

let firebaseApp: FirebaseApp | null = null;

function getFirebaseApp(): FirebaseApp {
  if (getApps().length > 0) return getApps()[0];
  return initializeApp(firebaseConfig);
}

// Always initialise (server-safe; Auth/RTDB calls are gated by the client check)
firebaseApp = getFirebaseApp();

export { firebaseApp };
export const auth = getAuth(firebaseApp);
export const db = getDatabase(firebaseApp);          // Realtime Database
export const firestore = getFirestore(firebaseApp);  // Firestore
export const storage = getStorage(firebaseApp);

/** Convenience getter used by lib/firestore/services.ts */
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
