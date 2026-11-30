import { createRemoteJWKSet, jwtVerify } from "jose";

// Firebase ID tokens are JWTs signed by Google. They can be verified with Google's
// public keys alone, so the server needs no service-account key or other secret.
// https://firebase.google.com/docs/auth/admin/verify-id-tokens#verify_id_tokens_using_a_third-party_jwt_library
const GOOGLE_JWKS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")
);

const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim();

/**
 * Verifies the Firebase ID token in the `Authorization: Bearer <token>` header.
 * Returns the caller's uid, or null when the header is missing or the token is invalid.
 */
export async function getVerifiedUid(req: Request): Promise<string | null> {
  if (!PROJECT_ID) {
    console.error("NEXT_PUBLIC_FIREBASE_PROJECT_ID is not set; cannot verify sign-in tokens.");
    return null;
  }

  const header = req.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return null;

  const token = header.slice("Bearer ".length).trim();
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, GOOGLE_JWKS, {
      issuer: `https://securetoken.google.com/${PROJECT_ID}`,
      audience: PROJECT_ID,
      algorithms: ["RS256"],
    });
    // Firebase puts the uid in `sub`; it must be a non-empty string.
    return typeof payload.sub === "string" && payload.sub.length > 0 ? payload.sub : null;
  } catch {
    return null;
  }
}
