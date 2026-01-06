// Server-side Firebase Admin SDK (for API routes)
import { initializeApp, getApps, cert, App } from 'firebase-admin/app';
import { getAuth, Auth } from 'firebase-admin/auth';
import { getFirestore, Firestore } from 'firebase-admin/firestore';

let adminApp: App | null = null;
let _adminAuth: Auth | null = null;
let _adminDb: Firestore | null = null;

function initializeAdminApp() {
  if (adminApp) return adminApp;
  
  if (getApps().length) {
    adminApp = getApps()[0];
    return adminApp;
  }

  const privateKey = process.env.FIREBASE_PRIVATE_KEY;
  
  if (!privateKey) {
    console.warn('FIREBASE_PRIVATE_KEY not set - Firebase Admin SDK not initialized');
    return null;
  }

  // Handle the private key formatting - replace \\n with actual newlines
  const formattedPrivateKey = privateKey.replace(/\\n/g, '\n');

  adminApp = initializeApp({
    credential: cert({
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: formattedPrivateKey,
    }),
  });
  
  return adminApp;
}

export const adminAuth = {
  verifyIdToken: async (token: string) => {
    const app = initializeAdminApp();
    if (!app) {
      throw new Error('Firebase Admin not initialized - missing FIREBASE_PRIVATE_KEY');
    }
    if (!_adminAuth) {
      _adminAuth = getAuth(app);
    }
    return _adminAuth.verifyIdToken(token);
  }
};

export const adminDb = {
  collection: (name: string) => {
    const app = initializeAdminApp();
    if (!app) {
      throw new Error('Firebase Admin not initialized - missing FIREBASE_PRIVATE_KEY');
    }
    if (!_adminDb) {
      _adminDb = getFirestore(app);
    }
    return _adminDb.collection(name);
  }
};

