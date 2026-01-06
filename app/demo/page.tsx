"use client";
import { useState } from "react";
import { Play, Pause, BookOpen } from "lucide-react";

export default function DemoPage() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white dark:from-gray-900 dark:to-black flex items-center justify-center px-4">
      <div className="max-w-3xl w-full text-center">
        <BookOpen className="mx-auto h-12 w-12 text-indigo-600 dark:text-indigo-400 mb-6" />
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Tigray Tutor – Quick Demo
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
          Experience a quick demo of Tigray Tutor's interactive learning
          platform. Click the play button below to see how our lessons work!
        </p>

        <div className="relative aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
          {/* Fake player UI */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={() => setPlaying((p) => !p)}
              className="p-4 rounded-full bg-white/20 backdrop-blur text-white hover:bg-white/30 transition"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? (
                <Pause className="h-10 w-10" />
              ) : (
                <Play className="h-10 w-10" />
              )}
            </button>
          </div>

          {/* Simple overlay text */}
          <div className="absolute bottom-4 left-4 text-white text-sm bg-black/50 px-3 py-1 rounded">
            {playing ? "Playing demo…" : "Click to play"}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="/auth/signup"
            className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            Start learning free
          </a>
          <a
            href="/"
            className="px-5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            Back to home
          </a>
        </div>
      </div>
    </div>
  );
}
