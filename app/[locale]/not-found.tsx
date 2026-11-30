import Link from "@/components/LocaleLink";
import { ArrowLeft, BookOpen, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-screen items-center justify-center bg-[#fbfdfb] px-4 py-16 dark:bg-[#07110f]"
    >
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
          <Compass className="h-7 w-7" aria-hidden />
        </div>
        <p className="mt-6 text-sm font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">404</p>
        <h1 className="mt-2 text-3xl font-black text-gray-950 sm:text-4xl dark:text-white">This page could not be found</h1>
        <p lang="ti" className="mt-3 text-lg font-semibold text-emerald-700 dark:text-emerald-300">
          እዚ ገጽ ኣይተረኽበን
        </p>
        <p className="mt-4 text-gray-600 dark:text-gray-400">
          The link may be old or mistyped. Head back home or keep learning with a lesson.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-bold text-white transition hover:bg-emerald-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to home
          </Link>
          <Link
            href="/lessons"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 font-bold text-gray-800 transition hover:bg-emerald-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800"
          >
            <BookOpen className="h-4 w-4" aria-hidden /> Explore lessons
          </Link>
        </div>
      </div>
    </main>
  );
}
