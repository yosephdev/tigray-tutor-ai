/**
 * LandingPage Component
 *
 * Main landing page for the Tigray Tutor AI educational platform.
 * This component provides a comprehensive introduction to the platform with:
 * - Hero section with call-to-action
 * - Social proof statistics
 * - Feature showcase
 * - Email signup form for new users
 * - Responsive design with dark mode support
 * - Scroll-triggered animations
 *
 * @component
 */

"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Brain,
  Globe,
  Users,
  Zap,
  Shield,
  Mail,
  ArrowRight,
  PlayCircle,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/auth/AuthProvider";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/site";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";

/**
 * AnimateOnScroll Component
 *
 * Wraps children with intersection observer animation that triggers on scroll.
 * The component fades in and slides up when it becomes visible in the viewport.
 *
 * @param {React.ReactNode} children - The content to animate
 * @param {string} [className] - Additional CSS classes to apply
 * @param {React.CSSProperties} [style] - Inline styles to apply
 * @returns {JSX.Element} Animated wrapper component
 */
const AnimateOnScroll = ({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setShow(true),
      { threshold: 0.2 } // Trigger when 20% of element is visible
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={style}
      className={`${className} transition-all duration-700 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {children}
    </div>
  );
};

/**
 * CountUp Component
 *
 * Animates number counting from 0 to target value when element enters viewport.
 * Uses requestAnimationFrame timing for smooth 60fps animation.
 *
 * @param {number} end - The final number to count up to
 * @param {number} [duration=1.5] - Animation duration in seconds (default: 1.5s)
 * @returns {JSX.Element} Animated counter display
 */
const CountUp = ({
  end,
  duration = 1.5,
}: {
  end: number;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        let start = 0;
        const increment = end / (duration * 60); // 60fps frame rate

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.ceil(start));
          }
        }, 16); // ~60fps (1000ms / 60)

        io.disconnect(); // Only animate once
      },
      { threshold: 0.5 } // Trigger when 50% visible
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{count.toLocaleString()}</span>;
};

/**
 * LandingPage Component
 *
 * Main landing page for Tigray Tutor application.
 *
 * Features:
 * - Hero section with dynamic typing animation
 * - Email signup form for lead generation
 * - Social proof with animated statistics
 * - Feature showcase grid
 * - Call-to-action sections
 * - Responsive footer with navigation
 *
 * @returns {JSX.Element} Complete landing page layout
 */
export default function LandingPage() {
  const { user } = useAuth(); // Get current authenticated user
  const [email, setEmail] = useState(""); // Email input state for signup form

  return (
    <>
      {/* Global styles for animations and effects */}
      <style jsx global>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        .shimmer {
          background: linear-gradient(
            110deg,
            #6366f1 30%,
            #a5b4fc 50%,
            #6366f1 70%
          );
          background-size: 200% 100%;
          animation: shimmer 3s linear infinite;
        }
        .card-hover {
          transform: translateZ(0);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card-hover:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1),
            0 8px 10px -6px rgb(0 0 0 / 0.1);
        }
        .typing::after {
          content: "|";
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          50% {
            opacity: 0;
          }
        }
      `}</style>

      <div className="min-h-screen bg-white dark:bg-gray-900">
        {/* Header Navigation */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex justify-between items-center">
              <Link
                href="/"
                className="flex items-center space-x-2 hover:opacity-80 transition"
                aria-label="Home"
              >
                <GraduationCap className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  {siteConfig.name}
                </span>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-6">
                <Link 
                  href="/demo" 
                  className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition font-medium"
                >
                  Demo
                </Link>
                <Link 
                  href="/lessons" 
                  className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition font-medium"
                >
                  Lessons
                </Link>
              </div>

              <div className="flex items-center space-x-3">
                <ThemeToggle />
                {user ? (
                  <Link href="/dashboard">
                    <Button className="bg-indigo-600 hover:bg-indigo-700">Dashboard</Button>
                  </Link>
                ) : (
                  <>
                    <Link href="/auth/signin" className="hidden sm:block">
                      <Button variant="ghost" className="font-medium">Sign In</Button>
                    </Link>
                    <Link href="/auth/signup">
                      <Button className="bg-indigo-600 hover:bg-indigo-700 font-medium">
                        Get Started Free
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        </header>

        {/* Hero Section */}
        <section className="container mx-auto px-4 pt-24 pb-16 grid md:grid-cols-2 gap-8 items-center">
          <AnimateOnScroll>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
              Master the Tigray curriculum
              <span className="text-indigo-600 dark:text-indigo-400 typing">
                {" "}
                in Tigrinya
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-xl">
              AI-powered tutoring that speaks your language. Offline-ready,
              curriculum-aligned, and built for students in Tigray.
            </p>

            {/* Email signup form - Only shown to non-authenticated users */}
            {!user && (
              <form
                className="mt-8 flex flex-col sm:flex-row gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.includes("@"))
                    window.location.href = `/auth/signup?email=${encodeURIComponent(
                      email
                    )}`;
                }}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Button
                  type="submit"
                  size="default"
                  className="shimmer text-white"
                >
                  Try now
                </Button>
              </form>
            )}

            {/* Trust indicators - Key value propositions */}
            <div className="mt-12 flex items-center gap-6 text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                <span className="text-sm">No credit card</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                <span className="text-sm">GDPR compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                <span className="text-sm">Works offline</span>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Hero illustration with demo link */}
          <AnimateOnScroll className="flex justify-center">
            <div className="relative w-full max-w-lg">
              <img
                src="/illustrations/student-dark.svg"
                alt="Tigrinya student learning"
                className="dark:block hidden w-full"
              />
              <img
                src="/illustrations/student-light.svg"
                alt="Tigrinya student learning"
                className="dark:hidden w-full"
              />
              <Link
                href="/demo"
                className="absolute bottom-6 right-6 flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-900 dark:text-white hover:scale-105 transition"
              >
                <PlayCircle className="h-4 w-4" />
                Watch demo
              </Link>
            </div>
          </AnimateOnScroll>
        </section>

        {/* Social Proof / Statistics Section */}
        <section className="bg-gray-50 dark:bg-gray-800/50 py-10">
          <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                <CountUp end={4257} />
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Students
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                <CountUp end={98} />%
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Graduation rate
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                <CountUp end={17} />
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Schools
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                4.9
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Average rating
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-24">
          <AnimateOnScroll className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
              Everything you need to excel
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              Designed for low-bandwidth environments, offline-first, and
              curriculum-aligned.
            </p>
          </AnimateOnScroll>

          {/* Feature cards grid - Core platform capabilities */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {[
              {
                icon: <Globe className="h-8 w-8 text-indigo-600" />,
                title: "Tigrinya-first interface",
                desc: "Switch between Tigrinya and English instantly.",
              },
              {
                icon: <Brain className="h-8 w-8 text-indigo-600" />,
                title: "AI-powered tutoring",
                desc: "Personal feedback and study paths for every learner.",
              },
              {
                icon: <BookOpen className="h-8 w-8 text-indigo-600" />,
                title: "Tigray curriculum",
                desc: "Aligned to Ministry of Education standards.",
              },
              {
                icon: <Zap className="h-8 w-8 text-indigo-600" />,
                title: "Offline-first",
                desc: "Download lessons and study without internet.",
              },
              {
                icon: <Users className="h-8 w-8 text-indigo-600" />,
                title: "Voice & PDF interaction",
                desc: "Ask questions by voice or upload any PDF.",
              },
              {
                icon: <Shield className="h-8 w-8 text-indigo-600" />,
                title: "Privacy focused",
                desc: "Your data stays on your device until you choose otherwise.",
              },
            ].map((f, i) => (
              <AnimateOnScroll
                key={i}
                className="card-hover"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <Card className="h-full">
                  <CardHeader>
                    {f.icon}
                    <CardTitle className="mt-4 text-lg">{f.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{f.desc}</CardDescription>
                  </CardContent>
                </Card>
              </AnimateOnScroll>
            ))}
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="container mx-auto px-4 py-20">
          <AnimateOnScroll>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to transform your learning?
              </h2>
              <p className="mt-4 text-lg opacity-90 max-w-xl mx-auto">
                Join thousands of students who are already studying smarter with
                Tigray Tutor.
              </p>
              <div className="mt-8 flex justify-center">
                {user ? (
                  <Link href="/dashboard">
                    <Button size="lg" variant="secondary">
                      Continue learning
                    </Button>
                  </Link>
                ) : (
                  <Link href="/auth/signup">
                    <Button
                      size="lg"
                      variant="secondary"
                      className="text-indigo-600 bg-white hover:bg-gray-100"
                    >
                      Get started today
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </AnimateOnScroll>
        </section>

        {/* Footer Section */}
        <Footer />
      </div>
    </>
  );
}
