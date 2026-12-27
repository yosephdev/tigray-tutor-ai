import Link from "@/components/LocaleLink";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  CloudOff,
  GraduationCap,
  Languages,
  MessageSquareText,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", ti: "/ti", "x-default": "/en" },
    },
  };
}

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Tigray Tutor AI",
  alternateName: "Tutor.Ternafit",
  areaServed: "Tigray",
  url: "https://tutor.ternafit.org",
  logo: "https://tutor.ternafit.org/pwa-512x512.png",
  description: "A bilingual, offline-ready AI learning platform for Tigray students, Grades 1-12.",
  inLanguage: ["en", "ti"],
  parentOrganization: { "@type": "NGO", name: "Ternafit", url: "https://ternafit.org" },
};

const FEATURES = [
  {
    icon: Languages,
    title: "Learn in your language",
    description: "Move between Tigrinya and English explanations without losing the thread of a lesson.",
  },
  {
    icon: Brain,
    title: "Ask, don't just search",
    description: "Use the AI tutor to unpack difficult ideas, request examples, and work step by step.",
  },
  {
    icon: BookOpen,
    title: "Built around school",
    description: "Explore subjects and grade levels from primary school through Grade 12.",
  },
  {
    icon: CloudOff,
    title: "Ready for weak connections",
    description: "Install the app and keep supported learning material available when connectivity drops.",
  },
  {
    icon: ShieldCheck,
    title: "A calmer learning space",
    description: "No advertising-led interface - just focused tools designed for students and educators.",
  },
  {
    icon: GraduationCap,
    title: "Part of Ternafit",
    description: "One of Ternafit's five platforms for Tigrayan communities, alongside TigriConnect, the Knowledge Base, the Support Hub, and Fithi.",
  },
];

const TERNAFIT_PLATFORMS = [
  { area: "Community", name: "TigriConnect", host: "connect.ternafit.org", role: "A meeting place for Tigrayans at home and across the diaspora." },
  { area: "Learning", name: "Tigray Tutor AI", host: "tutor.ternafit.org", role: "AI-supported learning in Tigrinya and English.", current: true },
  { area: "Knowledge", name: "Tigray Knowledge Base", host: "tigray.ternafit.org", role: "A searchable home for trusted information about Tigray." },
  { area: "Support", name: "Tigray Support Hub", host: "hub.ternafit.org", role: "A global directory of diaspora organisations and practical help." },
  { area: "Justice", name: "Fithi", host: "justice.ternafit.org", role: "Sourced reports, help contacts, campaigns and a memorial for people in Tigray and the diaspora." },
];

const STEPS = [
  ["01", "Pick a level", "Choose your grade and the subject you want to work on."],
  ["02", "Ask naturally", "Write a question in Tigrinya or English and add the context you already know."],
  ["03", "Learn actively", "Ask for another explanation, a worked example, or a short practice exercise."],
];

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#fbfdfb] dark:bg-[#07110f]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
      />
      <Navbar />

      <main id="main-content">
        <section className="relative overflow-hidden pb-20 pt-16 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(16,185,129,.18),transparent_32%),radial-gradient(circle_at_88%_30%,rgba(6,182,212,.16),transparent_30%),linear-gradient(180deg,#f0fdfa_0%,#fbfdfb_58%,transparent_100%)] dark:bg-[radial-gradient(circle_at_12%_18%,rgba(16,185,129,.12),transparent_32%),radial-gradient(circle_at_88%_30%,rgba(6,182,212,.1),transparent_30%)]"
          />
          <div className="relative container mx-auto grid items-center gap-14 px-4 lg:grid-cols-[1.04fr_.96fr] lg:gap-16">
            <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-emerald-700 shadow-sm backdrop-blur dark:border-emerald-800 dark:bg-gray-900/80 dark:text-emerald-300">
                <Sparkles className="h-4 w-4" aria-hidden />
                A Ternafit learning platform
              </div>

              <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-gray-950 sm:text-5xl lg:text-6xl dark:text-white">
                A patient tutor, in
                <span className="block bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent dark:from-emerald-400 dark:to-cyan-400">
                  Tigrinya and English.
                </span>
              </h1>

              <p lang="ti" className="mt-5 text-xl font-bold text-emerald-700 dark:text-emerald-300">
                መምህር ትግራይ — ንህዝቢ ትግራይ ትምህርቲ
              </p>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-gray-600 lg:mx-0 dark:text-gray-300">
                Understand difficult school topics, practise at your pace, and keep learning when the internet is unreliable.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Link
                  href="/demo"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3 font-bold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700 dark:shadow-none"
                >
                  Try the tutor <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href="/lessons"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white/80 px-7 py-3 font-bold text-gray-800 transition hover:border-emerald-300 hover:bg-emerald-50 dark:border-gray-700 dark:bg-gray-900/80 dark:text-gray-100 dark:hover:bg-gray-800"
                >
                  <Play className="h-4 w-4" aria-hidden /> Explore lessons
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-medium text-gray-600 lg:justify-start dark:text-gray-400">
                {["Grades 1-12", "No credit card", "Offline-ready"].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-600" aria-hidden />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl" aria-label="Example AI tutoring conversation">
              <div aria-hidden className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-gray-200 bg-white shadow-2xl shadow-emerald-950/10 dark:border-gray-800 dark:bg-gray-900 dark:shadow-black/30">
                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-600 text-white">
                      <GraduationCap className="h-5 w-5" aria-hidden />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white">Tigray Tutor</p>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400">Ready to help</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                    EN · ትግ
                  </span>
                </div>
                <div className="space-y-5 bg-gray-50/70 p-5 sm:p-7 dark:bg-gray-950/40">
                  <div className="ml-auto max-w-[86%] rounded-2xl rounded-br-md bg-emerald-600 px-4 py-3 text-sm leading-6 text-white">
                    Can you explain photosynthesis in simple words?
                  </div>
                  <div className="flex max-w-[92%] items-start gap-3">
                    <div className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cyan-100 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-300">
                      <Brain className="h-4 w-4" aria-hidden />
                    </div>
                    <div className="rounded-2xl rounded-tl-md border border-gray-200 bg-white px-4 py-3 text-sm leading-6 text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
                      Think of a leaf as a tiny kitchen. It uses sunlight for energy, takes in carbon dioxide from the air, and pulls water through the roots to make sugar for the plant.
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold text-gray-600 dark:text-gray-300">
                    {["Simplify", "In Tigrinya", "Quiz me"].map((label) => (
                      <div key={label} className="rounded-lg border border-gray-200 bg-white px-2 py-2.5 dark:border-gray-700 dark:bg-gray-800">
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Platform highlights" className="border-y border-gray-800 bg-gray-950 py-8 text-white">
          <div className="container mx-auto grid grid-cols-2 gap-6 px-4 text-center sm:grid-cols-4">
            {[["1-12", "Grade levels"], ["2", "Learning languages"], ["6", "Core subjects"], ["PWA", "Installable app"]].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-black text-emerald-300 sm:text-3xl">{value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gray-400">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-20 sm:py-24" aria-labelledby="features-heading">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Designed for real learning conditions</p>
              <h2 id="features-heading" className="mt-3 text-3xl font-black text-gray-950 sm:text-4xl dark:text-white">Useful where it matters most</h2>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Clear explanations, a focused interface, and flexible access across devices and connections.</p>
            </div>
            <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/5 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-emerald-800">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><Icon className="h-5 w-5" aria-hidden /></div>
                  <h3 className="mt-5 text-lg font-bold text-gray-950 dark:text-white">{title}</h3>
                  <p className="mt-2 leading-7 text-gray-600 dark:text-gray-400">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-20 sm:py-24 dark:bg-gray-900/60" aria-labelledby="steps-heading">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">A simple learning loop</p>
              <h2 id="steps-heading" className="mt-3 text-3xl font-black text-gray-950 sm:text-4xl dark:text-white">From question to confidence</h2>
            </div>
            <ol className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
              {STEPS.map(([number, title, description]) => (
                <li key={number} className="rounded-2xl border border-gray-200 bg-white p-7 dark:border-gray-800 dark:bg-gray-950">
                  <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">{number}</span>
                  <h3 className="mt-5 text-xl font-bold text-gray-950 dark:text-white">{title}</h3>
                  <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-4 py-20 sm:py-24" aria-labelledby="ecosystem-heading">
          <div className="container relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#082f2a] px-6 py-12 text-white shadow-2xl shadow-emerald-950/15 sm:px-10 sm:py-16 lg:px-14">
            <div aria-hidden className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
            <div aria-hidden className="absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl" />
            <div className="relative grid gap-12 lg:grid-cols-[.82fr_1.18fr] lg:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-[.18em] text-emerald-300">One of five Ternafit platforms</p>
                <h2 id="ecosystem-heading" className="mt-4 text-3xl font-black leading-tight sm:text-4xl">Learning connected to a wider mission</h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-emerald-50/75">Ternafit is a volunteer-led nonprofit building digital infrastructure for Tigrayan communities. Tigray Tutor AI is its learning platform, so students can keep learning when schools and classrooms are out of reach.</p>
                <a href="https://ternafit.org" className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-300 hover:text-emerald-200">
                  About Ternafit <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {TERNAFIT_PLATFORMS.map(({ area, name, host, role, current }, index) => (
                  <a key={host} href={`https://${host}`} aria-current={current ? "page" : undefined} className={`group flex min-h-44 flex-col justify-between rounded-2xl border p-5 sm:last:col-span-2 transition hover:-translate-y-1 ${current ? "border-emerald-300/60 bg-emerald-400/15" : "border-white/15 bg-white/[.07] hover:border-white/30 hover:bg-white/10"}`}>
                    <span className="flex items-center justify-between">
                      <span className={`grid h-9 w-9 place-items-center rounded-full text-sm font-black ${current ? "bg-emerald-300 text-emerald-950" : "bg-white/10 text-white"}`}>0{index + 1}</span>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-200/70">{current ? "You are here" : area}</span>
                    </span>
                    <span>
                      <span className="block font-bold text-white">{name}</span>
                      <span className="mt-1 block text-sm leading-6 text-emerald-50/70">{role}</span>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">{host}<ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" aria-hidden /></span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-24">
          <div className="container mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-cyan-700 px-6 py-12 text-center text-white shadow-2xl shadow-emerald-200 dark:shadow-none sm:px-12 sm:py-16">
            <MessageSquareText className="mx-auto h-11 w-11 text-emerald-200" aria-hidden />
            <h2 className="mt-5 text-3xl font-black sm:text-4xl">Bring your next question.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-emerald-100">Try the tutor before creating an account, or sign in to continue your learning journey.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/demo" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-7 py-3 font-bold text-emerald-700 hover:bg-emerald-50">Open the demo <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link href="/auth/signin" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-7 py-3 font-bold text-white hover:bg-white/20">Sign in</Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
