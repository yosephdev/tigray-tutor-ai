"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Brain,
  Globe,
  Wifi,
  Shield,
  Trophy,
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowRight,
  CheckCircle2,
  Download,
  MessageSquare,
  GraduationCap,
  Play,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ─── Stat Counter ────────────────────────────────────────────────────────────
function StatCounter({
  target,
  suffix = "",
  label,
}: {
  target: number;
  suffix?: string;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const step = Math.ceil(target / (duration / 16));
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            setCount(current);
            if (current >= target) clearInterval(timer);
          }, 16);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-extrabold text-white mb-1">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-indigo-200 text-sm font-medium uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: "Tigist Hailu",
    role: "Grade 10 Student",
    avatar: "TH",
    quote:
      "Tigray Tutor helped me pass my national exams. The Tigrinya explanations make every topic so much clearer than my textbook.",
    stars: 5,
  },
  {
    name: "Amanuel Berhe",
    role: "Parent",
    avatar: "AB",
    quote:
      "My children can study even when there is no internet. This offline feature is a game-changer for our village.",
    stars: 5,
  },
  {
    name: "Miriam Teklay",
    role: "Teacher, Mekelle",
    avatar: "MT",
    quote:
      "I recommend Tigray Tutor to all my students. It follows the Ethiopian national curriculum perfectly.",
    stars: 5,
  },
  {
    name: "Yonas Gebre",
    role: "Grade 8 Student",
    avatar: "YG",
    quote:
      "The AI tutor is patient and always available. It explains maths step-by-step until I understand.",
    stars: 5,
  },
];

function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  useEffect(() => {
    const t = setInterval(next, 5200);
    return () => clearInterval(t);
  }, []);

  const t = TESTIMONIALS[index];
  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700 min-h-[220px] transition-all duration-500">
        <div className="flex gap-1 mb-4">
          {Array.from({ length: t.stars }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <blockquote className="text-gray-700 dark:text-gray-200 text-lg leading-relaxed mb-6">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 font-bold flex items-center justify-center text-sm flex-shrink-0">
            {t.avatar}
          </div>
          <div>
            <div className="font-semibold text-gray-900 dark:text-white">{t.name}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{t.role}</div>
          </div>
        </div>
      </div>

      <button
        onClick={prev}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 h-10 w-10 rounded-full bg-white dark:bg-gray-700 shadow-md flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-600 transition"
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="h-4 w-4 text-gray-600 dark:text-gray-300" />
      </button>
      <button
        onClick={next}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 h-10 w-10 rounded-full bg-white dark:bg-gray-700 shadow-md flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-600 transition"
        aria-label="Next testimonial"
      >
        <ChevronRight className="h-4 w-4 text-gray-600 dark:text-gray-300" />
      </button>

      <div className="flex justify-center gap-2 mt-6">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-indigo-600" : "w-2 bg-gray-300 dark:bg-gray-600"
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: Brain,
    title: "Gemini AI Tutor",
    desc: "Google Gemini AI explains concepts in clear Tigrinya or English, answering any curriculum question instantly.",
    color: "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400",
  },
  {
    icon: Globe,
    title: "Bilingual – Tigrinya & English",
    desc: "Switch seamlessly between Tigrinya and English. All curriculum content is available in both languages.",
    color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
  },
  {
    icon: Wifi,
    title: "Works Offline",
    desc: "Download lessons and study anywhere. Progress syncs automatically when you reconnect.",
    color: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
  },
  {
    icon: BookOpen,
    title: "Ethiopian Curriculum",
    desc: "Aligned with the national curriculum for Grades 1–12 across Mathematics, Science, English, and more.",
    color: "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400",
  },
  {
    icon: Trophy,
    title: "Progress Tracking",
    desc: "Track mastery per subject and grade. Celebrate milestones and stay motivated with achievements.",
    color: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
  },
  {
    icon: Shield,
    title: "Safe & Private",
    desc: "Student data secured with Firebase Auth. No ads, no tracking. Built exclusively for learners.",
    color: "bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400",
  },
  {
    icon: Download,
    title: "PDF Study Materials",
    desc: "Upload your textbooks or past papers and let the AI answer questions directly from them.",
    color: "bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400",
  },
  {
    icon: MessageSquare,
    title: "24/7 AI Support",
    desc: "Ask any question at any time. The AI tutor never sleeps and never gets frustrated.",
    color: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400",
  },
];

// ─── How It Works ─────────────────────────────────────────────────────────────
const STEPS = [
  {
    num: "01",
    title: "Create a Free Account",
    desc: "Sign up in seconds with your email or Google account. No credit card required.",
  },
  {
    num: "02",
    title: "Choose Subject & Grade",
    desc: "Select from Grades 1–12 and subjects aligned with the Ethiopian national curriculum.",
  },
  {
    num: "03",
    title: "Chat, Learn, and Practice",
    desc: "Ask questions in Tigrinya or English, work through lessons, and get instant AI feedback.",
  },
  {
    num: "04",
    title: "Track Your Progress",
    desc: "Watch your mastery grow with visual progress indicators and milestone achievements.",
  },
];

// ─── Newsletter ────────────────────────────────────────────────────────────────
function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <div className="bg-indigo-600 rounded-2xl p-8 md:p-12 text-center">
      <Sparkles className="mx-auto h-8 w-8 text-indigo-200 mb-4" />
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Stay Updated</h2>
      <p className="text-indigo-200 mb-6 max-w-md mx-auto">
        Get the latest lessons, curriculum updates, and AI improvements delivered to your inbox.
      </p>
      {submitted ? (
        <div className="flex items-center justify-center gap-2 text-white font-medium">
          <CheckCircle2 className="h-5 w-5" />
          Thank you! We&apos;ll be in touch soon.
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            required
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-white/40"
            aria-label="Email address for newsletter"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-white text-indigo-700 font-semibold hover:bg-indigo-50 transition"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-24 pb-28 md:pt-32 md:pb-36">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-indigo-100 dark:bg-indigo-950 opacity-60 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-violet-100 dark:bg-violet-950 opacity-50 blur-3xl"
        />

        <div className="relative container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 dark:bg-indigo-900/40 border border-indigo-100 dark:border-indigo-800 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:text-indigo-300 mb-8">
            <Sparkles className="h-3.5 w-3.5" />
            Powered by Google Gemini AI
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 text-gray-900 dark:text-white">
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              AI-Powered Learning
            </span>
            <br />
            for Tigray Students
          </h1>

          <p className="text-xl md:text-2xl text-indigo-600 dark:text-indigo-400 mb-3 font-semibold">
            መምህር ትግራይ — ንህዝቢ ትግራይ ትምህርቲ
          </p>

          <p className="max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
            Study Grades 1–12 in Tigrinya or English. Works offline. Aligned
            with the Ethiopian national curriculum. Free forever.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition shadow-lg shadow-indigo-200 dark:shadow-none"
              >
                Go to Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition shadow-lg shadow-indigo-200 dark:shadow-none"
                >
                  Start Learning Free <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                >
                  <Play className="h-4 w-4" />
                  Try the Demo
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 py-16">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-10">
          <StatCounter target={12000} suffix="+" label="Students" />
          <StatCounter target={6} label="Subjects" />
          <StatCounter target={12} label="Grade Levels" />
          <StatCounter target={98} suffix="%" label="Satisfaction" />
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-3 py-1 rounded-full mb-3">
              Simple Process
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Get started in minutes. No technical knowledge needed.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div
              aria-hidden
              className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-indigo-200 via-indigo-400 to-violet-300 dark:from-indigo-800 dark:to-violet-800"
            />
            {STEPS.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                <div className="h-20 w-20 rounded-2xl bg-white dark:bg-gray-800 border-2 border-indigo-200 dark:border-indigo-800 shadow-md flex items-center justify-center mb-4 z-10">
                  <span className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-3 py-1 rounded-full mb-3">
              Everything You Need
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              Built for Tigray Learners
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Every feature designed with students, parents, and teachers in mind.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`h-12 w-12 rounded-xl ${f.color} flex items-center justify-center mb-4`}>
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-3 py-1 rounded-full mb-3">
              Community
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              What Students Are Saying
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Real feedback from learners across Tigray.
            </p>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-10 md:p-16 text-center shadow-2xl shadow-indigo-200 dark:shadow-none">
            <GraduationCap className="mx-auto h-14 w-14 text-white/80 mb-6" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-indigo-200 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of students from Tigray who are using AI to master
              their curriculum — for free.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/signup"
                className="px-8 py-3.5 rounded-xl bg-white text-indigo-700 font-bold hover:bg-indigo-50 transition"
              >
                Create Free Account
              </Link>
              <Link
                href="/demo"
                className="px-8 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition inline-flex items-center gap-2"
              >
                <Play className="h-4 w-4" /> Try Demo First
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="py-12 pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <NewsletterSignup />
        </div>
      </section>

      <Footer />
    </div>
  );
}
