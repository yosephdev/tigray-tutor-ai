import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";

import { getAdminDb } from "@/lib/firebase-admin";

export async function POST(req: Request) {
  const { userId } = (await req.json().catch(() => ({}))) as { userId?: string };

  if (!userId) {
    return NextResponse.json({ error: "User ID is required" }, { status: 400 });
  }

  try {
    const db = getAdminDb();
    const userRef = db.collection("users").doc(userId);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      await userRef.set({ points: 1 });
    } else {
      await userRef.update({ points: FieldValue.increment(1) });
    }

    return NextResponse.json({ message: "Points awarded successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error awarding points:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

  }
}
}
