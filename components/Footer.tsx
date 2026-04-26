"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Mail,
  Github,
  Twitter,
  Facebook,
  Linkedin,
  Globe,
  ArrowUp,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useAuth } from "@/components/auth/AuthProvider";

// ─── Ternafit sibling projects ─────────────────────────────────────────────────
const TERNAFIT_PROJECTS = [
  {
    name: "Ternafit",
    href: "https://ternafit.org",
    desc: "The parent platform",
  },
  {
    name: "Tigray.Ternafit",
    href: "https://tigray.ternafit.org",
    desc: "Tigray community hub",
  },
  {
    name: "Tutor.Ternafit",
    href: "https://tutor.ternafit.org",
    desc: "AI Tutor (you are here)",
  },
];

const SOCIALS = [
  { Icon: Github,   href: siteConfig.social.github,              label: "GitHub" },
  { Icon: Twitter,  href: siteConfig.social.twitter,             label: "Twitter / X" },
  { Icon: Facebook, href: "https://facebook.com/ternafit",       label: "Facebook" },
  { Icon: Linkedin, href: "https://linkedin.com/company/ternafit", label: "LinkedIn" },
] as const;

// ─── Newsletter sub-form ───────────────────────────────────────────────────────
function NewsletterForm() {
  const [email, setEmail]       = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: wire to real newsletter API
    setSubscribed(true);
    setEmail("");
  };

  if (subscribed) {
    return (
      <div className="flex items-center gap-2 text-green-400 text-sm font-medium">
        <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
        Subscribed! Thank you.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        required
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 px-3 py-2 text-sm rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-w-0"
        aria-label="Email address for newsletter"
      />
      <button
        type="submit"
        className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition flex-shrink-0"
      >
        Subscribe
      </button>
    </form>
  );
}

// ─── Auth-dependent account links ─────────────────────────────────────────────
// Rendered only after mount to avoid SSR hydration mismatch.
function AccountLinks() {
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // Skeleton placeholder matching unauthenticated state
    return (
      <>
        <li><Link href="/auth/signin"  className="hover:text-white transition">Sign In</Link></li>
        <li><Link href="/auth/signup"  className="hover:text-white transition">Create Account</Link></li>
        <li><Link href="/demo"         className="hover:text-white transition">Try Demo</Link></li>
      </>
    );
  }

  return user ? (
    <>
      <li><Link href="/dashboard" className="hover:text-white transition">My Dashboard</Link></li>
      <li><Link href="/settings"  className="hover:text-white transition">Profile &amp; Settings</Link></li>
      <li><Link href="/lessons"   className="hover:text-white transition">My Lessons</Link></li>
      <li><Link href="/demo"      className="hover:text-white transition">AI Tutor Chat</Link></li>
    </>
  ) : (
    <>
      <li><Link href="/auth/signin" className="hover:text-white transition">Sign In</Link></li>
      <li><Link href="/auth/signup" className="hover:text-white transition">Create Account</Link></li>
      <li><Link href="/demo"        className="hover:text-white transition">Try Demo</Link></li>
    </>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-gray-950 text-gray-400 border-t border-gray-800">
      {/* Main grid */}
      <div className="container mx-auto px-4 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">

        {/* ── Brand + Newsletter ── */}
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-2 group mb-4">
            <GraduationCap className="h-7 w-7 text-indigo-400 group-hover:text-indigo-300 transition" />
            <span className="text-xl font-bold text-white group-hover:text-indigo-200 transition">
              {siteConfig.name}
            </span>
          </Link>

          <p className="text-sm leading-relaxed mb-1">
            AI-powered learning for Tigrinya students — curriculum-aligned,
            offline-ready, and free forever.
          </p>
          <p className="text-xs text-gray-600 mb-6">
            A{" "}
            <a
              href="https://ternafit.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-500 hover:text-indigo-400 transition"
            >
              {siteConfig.organization}
            </a>{" "}
            project
          </p>

          {/* Newsletter */}
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
            Newsletter
          </p>
          <NewsletterForm />

          {/* Social icons */}
          <div className="flex gap-3 mt-6">
            {SOCIALS.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="h-9 w-9 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-indigo-600 hover:text-white transition"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* ── Learn ── */}
        <div className="lg:col-span-2">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Learn</p>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: "Dashboard",    href: "/dashboard" },
              { label: "Lessons",      href: "/lessons" },
              { label: "AI Tutor Chat",href: "/demo" },
              { label: "Exercises",    href: "/lessons" },
              { label: "Progress",     href: "/dashboard" },
            ].map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="hover:text-white transition">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Account (hydration-safe) ── */}
        <div className="lg:col-span-2">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Account</p>
          <ul className="space-y-2.5 text-sm">
            <AccountLinks />
          </ul>
        </div>

        {/* ── Ternafit Projects ── */}
        <div className="lg:col-span-2">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
            Ternafit Projects
          </p>
          <ul className="space-y-3 text-sm">
            {TERNAFIT_PROJECTS.map((p) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-1.5 hover:text-white transition"
                >
                  <ExternalLink className="h-3.5 w-3.5 mt-0.5 flex-shrink-0 opacity-50 group-hover:opacity-100 transition" />
                  <div>
                    <div className="text-gray-300 group-hover:text-white transition font-medium">
                      {p.name}
                    </div>
                    <div className="text-xs text-gray-600 group-hover:text-gray-400 transition">
                      {p.desc}
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Contact ── */}
        <div className="lg:col-span-2">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Contact</p>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="flex items-center gap-2 hover:text-white transition"
              >
                <Mail className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                {siteConfig.supportEmail}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition"
              >
                <Globe className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                tutor.ternafit.org
              </a>
            </li>
          </ul>

          <div className="mt-6 space-y-1.5">
            <Link href="/privacy" className="text-xs hover:text-white transition block">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs hover:text-white transition block">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-gray-600 text-center md:text-left text-xs">
            © {new Date().getFullYear()}{" "}
            <span className="text-gray-400 font-medium">{siteConfig.name}</span> by{" "}
            <a
              href="https://ternafit.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 transition"
            >
              {siteConfig.organization}
            </a>
            . All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span
              className="text-indigo-500 font-semibold text-xs"
              lang="ti"
              aria-label="For the people of Tigray, education"
            >
              {siteConfig.taglineTigrinya}
            </span>
            <button
              onClick={scrollToTop}
              className="h-8 w-8 rounded-full bg-gray-800 hover:bg-indigo-600 transition flex items-center justify-center"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="h-3.5 w-3.5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
