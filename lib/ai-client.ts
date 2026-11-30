import { GoogleGenerativeAI, type GenerativeModel } from "@google/generative-ai";

// .env.example documents GOOGLE_GEMINI_API_KEY; GEMINI_API_KEY is accepted for older deployments.
const GEMINI_API_KEY = (process.env.GOOGLE_GEMINI_API_KEY || process.env.GEMINI_API_KEY)?.trim();
const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || "gemini-flash-latest";

const TUTOR_INSTRUCTIONS = `You are Tigray Tutor, a patient, encouraging tutor for students in Tigray (Grades 1-12), part of the Ternafit platform.
- Reply in the language the student writes in. If they write in Tigrinya (ትግርኛ), reply in clear Tigrinya using Ge'ez script; if in English, reply in simple English.
- Explain step by step, use short paragraphs and concrete everyday examples, and check understanding with a short follow-up question.
- For homework or exam problems, guide the student toward the answer instead of only giving it.
- Keep content age-appropriate. If you are unsure about a fact, say so.`;

class AIClient {
  private model: GenerativeModel | null = null;

  private getModel(): GenerativeModel {
    if (this.model) return this.model;
    if (!GEMINI_API_KEY) {
      throw new Error("AI service is not configured. Please try again later.");
    }
    this.model = new GoogleGenerativeAI(GEMINI_API_KEY).getGenerativeModel({
      model: GEMINI_MODEL,
      systemInstruction: TUTOR_INSTRUCTIONS,
    });
    return this.model;
  }

  private async generate(parts: Parameters<GenerativeModel["generateContent"]>[0]) {
    try {
      const result = await this.getModel().generateContent(parts);
      return result.response.text();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("Gemini request failed:", message);
      if (/429|503|quota|overloaded/i.test(message)) {
        throw new Error("AI service is currently overloaded. Please try again later.");
      }
      throw new Error("Failed to get a response from the AI tutor.");
    }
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
