import Link from "@/components/LocaleLink";
import { BookOpen, WifiOff } from "lucide-react";

export const metadata = {
  title: "Offline",
  robots: { index: false },
};

export default function Offline() {
  return (
    <main
      id="main-content"
      className="flex min-h-screen items-center justify-center bg-[#fbfdfb] px-4 py-16 dark:bg-[#07110f]"
    >
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
          <WifiOff className="h-7 w-7" aria-hidden />
        </div>
        <h1 className="mt-6 text-3xl font-black text-gray-950 sm:text-4xl dark:text-white">You are offline</h1>
        <p lang="ti" className="mt-3 text-lg font-semibold text-emerald-700 dark:text-emerald-300">
          ኢንተርነት የለን
        </p>
        <p className="mt-4 text-gray-600 dark:text-gray-400">
          This page is not saved on your device yet. Lessons you have already opened are still available.
          Reconnect to ask the AI tutor new questions.
        </p>
        <Link
          href="/lessons"
          className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-bold text-white transition hover:bg-emerald-700"
        >
          <BookOpen className="h-4 w-4" aria-hidden /> Open saved lessons
        </Link>
      </div>
    </main>
  );
}
