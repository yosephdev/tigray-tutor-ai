import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";

import { getAdminDb } from "@/lib/firebase-admin";
import { getVerifiedUid } from "@/lib/verify-request";

// Awards one point to the signed-in user. The uid comes from the verified
// ID token, never from the request body, so callers can only credit themselves.
export async function POST(req: Request) {
  const userId = await getVerifiedUid(req);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await getAdminDb()
      .collection("users")
      .doc(userId)
      .set({ points: FieldValue.increment(1) }, { merge: true });

    return NextResponse.json({ message: "Points awarded successfully" });
  } catch (error) {
    console.error("Error awarding points:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
