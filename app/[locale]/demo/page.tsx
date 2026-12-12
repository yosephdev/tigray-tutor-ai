"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "@/components/LocaleLink";
import {
  Send,
  Mic,
  Paperclip,
  X,
  ArrowLeft,
  Upload,
  CheckCircle2,
  User,
  Sparkles,
} from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────────
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

// ─── Simulated AI responses ────────────────────────────────────────────────────
const AI_RESPONSES: Record<string, string> = {
  math: `ሒሳብ (Mathematics) – Great question! Let me explain step by step.

**The Pythagorean theorem** states that in a right-angled triangle:
  **a² + b² = c²**
where *c* is the hypotenuse (longest side).

**Example:** If a = 3 and b = 4, then:
  3² + 4² = 9 + 16 = 25 → c = √25 = **5**

Try solving: if a = 5 and b = 12, what is c? 😊`,

  science: `Science – ሳይንስ

**Photosynthesis** is the process plants use to convert light energy into food:

  **6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂**

In simple terms:
1. Plants absorb **sunlight** through chlorophyll
2. They take in **CO₂** from the air
3. They absorb **water** through roots
4. They produce **glucose** (food) and release **oxygen**

This is why plants are essential for all life on Earth! 🌿`,

  history: `History – ታሪኽ

**The Kingdom of Aksum (ኣኽሱም)** was one of the great civilizations of the ancient world, centred in Tigray.

Key facts:
- It flourished from about the **1st to the 7th century CE**
- Its Red Sea port of **Adulis** linked Tigray to trade with Rome, Arabia, and India
- Aksum minted its **own gold, silver, and bronze coins**, which few ancient kingdoms did
- The giant carved **stelae** still standing in Aksum are among the tallest monoliths ever raised
- The **Ge'ez script** used to write Tigrinya today grew from this period

A 3rd-century writer named Aksum as one of the four great kingdoms of the world, alongside Rome, Persia, and China. 🏛️`,

  default: `Hello! ሰላም! 👋 I'm your Tigray Tutor AI, powered by Gemini.

I'm here to help you with your school subjects from Grade 1 to Grade 12. I can explain topics in **Tigrinya** or **English**.

You can ask me about:
- 📐 **Mathematics** – algebra, geometry, calculus
- 🔬 **Science** – biology, chemistry, physics
- 📖 **English** – grammar, literature, writing
- 🌍 **Social Studies** – geography, civics
- 📚 **Tigrinya** language and literature

What would you like to learn today?`,
};

function getSimulatedResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("math") || lower.includes("ሒሳብ") || lower.includes("pythagor") || lower.includes("equation")) {
    return AI_RESPONSES.math;
  }
  if (lower.includes("science") || lower.includes("ሳይንስ") || lower.includes("photo") || lower.includes("biology")) {
    return AI_RESPONSES.science;
  }
  if (lower.includes("history") || lower.includes("ታሪኽ") || lower.includes("aksum") || lower.includes("axum") || lower.includes("ኣኽሱም")) {
    return AI_RESPONSES.history;
  }
  return AI_RESPONSES.default;
}

// ─── Typing indicator ─────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex items-end gap-3">
      <div className="h-8 w-8 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center flex-shrink-0">
        <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
      </div>
      <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl rounded-bl-none px-4 py-3 flex gap-1 items-center">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2 w-2 rounded-full bg-gray-400 dark:bg-gray-500 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Message Bubble ───────────────────────────────────────────────────────────
function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex items-end gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isUser
            ? "bg-emerald-600 text-white"
            : "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400"
        }`}
      >
        {isUser ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
      </div>
      <div
        className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
          isUser
            ? "bg-emerald-600 text-white rounded-br-none"
            : "bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-gray-800 dark:text-gray-100 rounded-bl-none"
        }`}
      >
        {renderBold(msg.content)}
      </div>
    </div>
  );
}

// The canned demo answers use **bold** markdown; show it as bold, not asterisks.
function renderBold(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
      <strong key={i} className="font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

// ─── PDF Upload mock ──────────────────────────────────────────────────────────
function PdfUploadModal({ onClose }: { onClose: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const simulate = () => {
    setProgress(0);
    setDone(false);
    let p = 0;
    const t = setInterval(() => {
      p += Math.floor(Math.random() * 18) + 8;
      if (p >= 100) {
        p = 100;
        clearInterval(t);
        setDone(true);
      }
      setProgress(p);
    }, 200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Upload PDF"
    >
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-gray-900 dark:text-white">Upload Study Material</h2>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-8 text-center mb-5 cursor-pointer hover:border-emerald-400 dark:hover:border-emerald-600 transition"
          onClick={() => fileRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && fileRef.current?.click()}
          aria-label="Drop PDF here or click to select"
        >
          <Upload className="h-10 w-10 mx-auto text-gray-400 mb-3" />
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Drag & drop your PDF here or{" "}
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">browse</span>
          </p>
          <p className="text-xs text-gray-400 mt-1">Supports: PDF, up to 20 MB</p>
          <input
            ref={fileRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={simulate}
            aria-label="Select PDF file"
          />
        </div>

        {progress > 0 && (
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-gray-500 dark:text-gray-400">Uploading…</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-medium">{progress}%</span>
            </div>
            <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            {done && (
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400 text-sm mt-3 font-medium">
                <CheckCircle2 className="h-4 w-4" />
                PDF ready. Ask the AI questions about it!
              </div>
            )}
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition text-sm"
        >
          Done
        </button>
      </div>
    </div>
  );
}

// ─── Suggested prompts ─────────────────────────────────────────────────────────
const SUGGESTED = [
  "Explain the Pythagorean theorem",
  "What is photosynthesis? ሳይንስ",
  "Tell me about the Kingdom of Aksum",
  "Help me with Grade 10 Mathematics",
];

// ─── Main Demo Page ────────────────────────────────────────────────────────────
export default function DemoPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "0",
      role: "assistant",
      content: AI_RESPONSES.default,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showPdf, setShowPdf] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: trimmed,
      timestamp: new Date(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);

    // Simulate AI latency
    setTimeout(() => {
      setTyping(false);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getSimulatedResponse(trimmed),
        timestamp: new Date(),
      };
      setMessages((m) => [...m, aiMsg]);
    }, 1400 + Math.random() * 600);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 flex items-center gap-3 flex-shrink-0">
        <Link
          href="/"
          className="h-8 w-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          aria-label="Back to home"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div className="h-8 w-8 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
          <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm text-gray-900 dark:text-white">Tigray Tutor AI</div>
          <div className="text-xs text-green-500 font-medium">Online (Demo)</div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPdf(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            aria-label="Upload PDF"
          >
            <Paperclip className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Upload PDF</span>
          </button>
          <Link
            href="/auth/signup"
            className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition"
          >
            Sign Up Free
          </Link>
        </div>
      </header>

      {/* Chat area */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} msg={msg} />
          ))}
          {typing && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>
      </main>

      {/* Suggested prompts */}
      {messages.length === 1 && !typing && (
        <div className="flex-shrink-0 px-4 pb-2">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-medium">Suggested questions:</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="px-3 py-1.5 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-300 hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Input bar */}
      <div className="flex-shrink-0 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-end gap-3">
          {/* Voice placeholder */}
          <button
            className="h-10 w-10 flex-shrink-0 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Voice input (coming soon)"
            title="Voice input – coming soon"
            disabled
          >
            <Mic className="h-5 w-5" />
          </button>

          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything in Tigrinya or English… (Enter to send)"
              rows={1}
              className="w-full resize-none rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-gray-400 dark:placeholder-gray-500 max-h-36 overflow-y-auto"
              style={{ lineHeight: "1.5" }}
              aria-label="Chat input"
            />
          </div>

          <button
            onClick={() => send(input)}
            disabled={!input.trim() || typing}
            className="h-10 w-10 flex-shrink-0 rounded-xl flex items-center justify-center bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-2">
          Demo mode — responses are simulated.{" "}
          <Link href="/auth/signup" className="text-emerald-500 hover:underline">
            Sign up for full AI access.
          </Link>
        </p>
      </div>

      {/* PDF modal */}
      {showPdf && <PdfUploadModal onClose={() => setShowPdf(false)} />}
    </div>
  );
}
