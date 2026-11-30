import { NextResponse } from "next/server";
import { z } from "zod";

import { aiClient } from "@/lib/ai-client";
import { chatService } from "@/lib/chat-service";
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

  let response: string;
  try {
    if (actionType === "translate") {
      response = await aiClient.translate(userMessage, "Tigrinya");
    } else if (actionType === "analyze_image" && imageData) {
      response = await aiClient.analyzeImage(imageData, userMessage, imageMimeType);
    } else {
      response = await aiClient.tutor(userMessage);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "AI request failed";
    const status = message.includes("overloaded") ? 503 : 502;
    return NextResponse.json({ error: message }, { status });
  }

  // History is best-effort: a storage failure should not hide the answer.
  try {
    const now = Date.now();
    await chatService.saveMessage(userId, {
      content: userMessage,
      isUser: true,
      timestamp: now,
      type: imageData ? "image" : "text",
    });
    await chatService.saveMessage(userId, {
      content: response,
      isUser: false,
      timestamp: now + 1,
      type: "text",
    });
  } catch (error) {
    console.error("Failed to save chat history:", error);
  }

  return NextResponse.json({ response });
}

export async function GET(req: Request) {
  const userId = await getVerifiedUid(req);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const messages = await chatService.getMessages(userId);
    return NextResponse.json(messages.slice(-100));
  } catch (error) {
    console.error("Failed to load chat history:", error);
    return NextResponse.json({ error: "Could not load chat history" }, { status: 500 });
  }
}
