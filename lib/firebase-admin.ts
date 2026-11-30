import { initializeApp, getApps, cert, type App } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { getDatabase } from "firebase-admin/database";

// Hosting dashboards often store values with a trailing newline; trim everything.
const env = (name: string) => process.env[name]?.trim() || undefined;

function getAdminApp(): App {
  const existing = getApps();
  if (existing.length > 0) return existing[0];

  const projectId = env("FIREBASE_PROJECT_ID") || env("NEXT_PUBLIC_FIREBASE_PROJECT_ID");
  const databaseURL = env("NEXT_PUBLIC_FIREBASE_DATABASE_URL");

  // Option 1: full service-account JSON in one variable.
  const serviceAccountJson = env("FIREBASE_SERVICE_ACCOUNT_KEY");
  if (serviceAccountJson) {
    return initializeApp({ credential: cert(JSON.parse(serviceAccountJson)), projectId, databaseURL });
  }

  // Option 2: client email + private key (what .env.example documents).
  const clientEmail = env("FIREBASE_CLIENT_EMAIL");
  const privateKey = env("FIREBASE_PRIVATE_KEY")
    ?.replace(/^"|"$/g, "")
    .replace(/\\n/g, "\n");
  if (clientEmail && privateKey && projectId) {
    return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }), projectId, databaseURL });
  }

  // Option 3: Google Cloud environments with Application Default Credentials.
  if (env("GOOGLE_CLOUD_PROJECT")) {
    return initializeApp({ projectId, databaseURL });
  }

  throw new Error(
    "Firebase Admin is not configured. Set FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY (or FIREBASE_SERVICE_ACCOUNT_KEY)."
  );
}

export function getAdminAuth() {
  return getAuth(getAdminApp());
}

export function getAdminDb() {
  return getFirestore(getAdminApp());
}

export function getAdminDatabase() {
  return getDatabase(getAdminApp());
}
