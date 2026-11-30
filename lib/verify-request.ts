import { getAdminAuth } from "@/lib/firebase-admin";

/**
 * Verifies the Firebase ID token in the `Authorization: Bearer <token>` header.
 * Returns the caller's uid, or null when the header is missing or the token is invalid.
 */
export async function getVerifiedUid(req: Request): Promise<string | null> {
  const header = req.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return null;

  const token = header.slice("Bearer ".length).trim();
  if (!token) return null;

  try {
    const decoded = await getAdminAuth().verifyIdToken(token);
    return decoded.uid;
  } catch {
    return null;
  }
}
