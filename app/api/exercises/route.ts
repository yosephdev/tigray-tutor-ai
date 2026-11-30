import { NextResponse } from "next/server";
import { z } from "zod";

import { aiClient } from "@/lib/ai-client";
import { getVerifiedUid } from "@/lib/verify-request";

// ~3 MB image once base64-decoded; keeps requests under the 4.5 MB function body limit.
const MAX_IMAGE_BASE64_LENGTH = 4_000_000;

const inputSchema = z.object({
  userMessage: z.string().trim().min(1).max(2000),
  actionType: z.enum(["translate", "tutor", "analyze_image"]),
  imageData: z.string().max(MAX_IMAGE_BASE64_LENGTH).optional(),
  imageMimeType: z
    .enum(["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"])
    .optional(),
});

// AI tutor endpoint. Only signed-in students may use it (protects the Gemini quota).
// Chat history and points are saved by the browser into Firestore under the
// student's own account, guarded by firestore.rules.
export async function POST(req: Request) {
  const userId = await getVerifiedUid(req);
  if (!userId) {
    return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  }

  const parsed = inputSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input format" }, { status: 400 });
  }
  const { userMessage, actionType, imageData, imageMimeType } = parsed.data;

  try {
    let response: string;
    if (actionType === "translate") {
      response = await aiClient.translate(userMessage, "Tigrinya");
    } else if (actionType === "analyze_image" && imageData) {
      response = await aiClient.analyzeImage(imageData, userMessage, imageMimeType);
    } else {
      response = await aiClient.tutor(userMessage);
    }
    return NextResponse.json({ response });
  } catch (error) {
    const message = error instanceof Error ? error.message : "AI request failed";
    const status = message.includes("overloaded") ? 503 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}
