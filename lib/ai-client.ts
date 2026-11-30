import { GoogleGenerativeAI, type GenerativeModel } from "@google/generative-ai";

// .env.example documents GOOGLE_GEMINI_API_KEY; GEMINI_API_KEY is accepted for older deployments.
const GEMINI_API_KEY = (process.env.GOOGLE_GEMINI_API_KEY || process.env.GEMINI_API_KEY)?.trim();
const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || "gemini-flash-latest";
// Used once when the main model is busy (503) or rate-limited (429), which is
// common on the free tier. The lite model has its own, separate quota.
const GEMINI_FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL?.trim() || "gemini-flash-lite-latest";

const TUTOR_INSTRUCTIONS = `You are Tigray Tutor, a patient, encouraging tutor for students in Tigray (Grades 1-12), part of the Ternafit platform.
- Reply in the language the student writes in. If they write in Tigrinya (ትግርኛ), reply in clear Tigrinya using Ge'ez script; if in English, reply in simple English.
- Explain step by step, use short paragraphs and concrete everyday examples, and check understanding with a short follow-up question.
- For homework or exam problems, guide the student toward the answer instead of only giving it.
- Keep content age-appropriate. If you are unsure about a fact, say so.`;

const isBusyError = (message: string) => /429|503|quota|overloaded|high demand|unavailable/i.test(message);

class AIClient {
  private models = new Map<string, GenerativeModel>();

  private getModel(name: string): GenerativeModel {
    const cached = this.models.get(name);
    if (cached) return cached;
    if (!GEMINI_API_KEY) {
      throw new Error("AI service is not configured. Please try again later.");
    }
    const model = new GoogleGenerativeAI(GEMINI_API_KEY).getGenerativeModel({
      model: name,
      systemInstruction: TUTOR_INSTRUCTIONS,
    });
    this.models.set(name, model);
    return model;
  }

  private async generate(parts: Parameters<GenerativeModel["generateContent"]>[0]) {
    const candidates = [GEMINI_MODEL, GEMINI_FALLBACK_MODEL].filter((m, i, all) => all.indexOf(m) === i);
    let lastMessage = "";

    for (const name of candidates) {
      try {
        const result = await this.getModel(name).generateContent(parts);
        return result.response.text();
      } catch (error) {
        lastMessage = error instanceof Error ? error.message : String(error);
        console.error(`Gemini request failed (${name}):`, lastMessage);
        // Only a busy/rate-limited model is worth retrying on the fallback.
        if (!isBusyError(lastMessage)) break;
      }
    }

    if (isBusyError(lastMessage)) {
      throw new Error("AI service is currently overloaded. Please try again later.");
    }
    throw new Error("Failed to get a response from the AI tutor.");
  }

  tutor(question: string) {
    return this.generate(question);
  }

  translate(text: string, targetLanguage: string) {
    return this.generate(
      `Translate the following text to ${targetLanguage}. Reply with the translation only.\n\n${text}`
    );
  }

  analyzeImage(imageDataBase64: string, prompt: string, mimeType = "image/jpeg") {
    return this.generate([prompt, { inlineData: { data: imageDataBase64, mimeType } }]);
  }
}

export const aiClient = new AIClient();
