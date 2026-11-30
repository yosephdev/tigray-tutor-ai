"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "@/components/LocaleLink";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  Sun,
  Moon,
  Monitor,
  Globe,
  ChevronDown,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useAuth } from "@/components/auth/AuthProvider";
import { siteConfig } from "@/config/site";

// ─── Nav items ─────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home",    labelTi: "መእተዊ",  href: "/" },
  { label: "Lessons", labelTi: "ትምህርቲ", href: "/lessons" },
  { label: "Demo",    labelTi: "ፈተና",   href: "/demo" },
];

const AUTH_NAV = [
  { label: "Dashboard", labelTi: "ዳሽቦርድ", href: "/dashboard" },
];

type Lang = "en" | "ti";

// ─── Theme cycler ──────────────────────────────────────────────────────────────
function ThemeCycler() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="h-9 w-9" aria-hidden />;

  const cycle = () => {
    if (theme === "system") setTheme("light");
    else if (theme === "light") setTheme("dark");
    else setTheme("system");
  };

  const label =
    theme === "system" ? "System theme" : resolvedTheme === "dark" ? "Dark theme" : "Light theme";

  const Icon = theme === "system" ? Monitor : resolvedTheme === "dark" ? Moon : Sun;

  return (
    <button
      onClick={cycle}
      className="h-9 w-9 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      aria-label={`Toggle theme (currently ${label})`}
    >
      <Icon className="h-[18px] w-[18px]" />
    </button>
  );
}

// ─── Language switcher ─────────────────────────────────────────────────────────
// eslint-disable-next-line no-unused-vars
function LanguageSwitcher({ lang, setLang }: { lang: Lang; setLang: (value: Lang) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const options: { value: Lang; label: string }[] = [
    { value: "en", label: "English" },
    { value: "ti", label: "ትግርኛ (Tigrinya)" },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
        className="flex items-center gap-1.5 h-9 px-3 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      >
        <Globe className="h-4 w-4" />
        <span>{lang === "en" ? "EN" : "ትግ"}</span>
        <ChevronDown
          className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Language options"
          className="absolute right-0 mt-1.5 w-44 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-xl z-50 py-1 overflow-hidden"
        >
          {options.map((opt) => (
            <li key={opt.value} role="option" aria-selected={lang === opt.value}>
              <button
                onClick={() => { setLang(opt.value); setOpen(false); }}
                className={`w-full text-left px-4 py-2.5 text-sm transition ${
                  lang === opt.value
                    ? "text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-900/30"
                    : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ─── Main Navbar ───────────────────────────────────────────────────────────────
export default function Navbar() {
  const pathname   = usePathname();
  const router = useRouter();
  const { user }   = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled,   setScrolled]   = useState(false);
  const lang: Lang = pathname.startsWith("/ti") ? "ti" : "en";

  const handleSetLang = (l: Lang) => {
    const localeFreePath = pathname.replace(/^\/(en|ti)(?=\/|$)/, "") || "/";
    router.replace(`/${l}${localeFreePath === "/" ? "" : localeFreePath}`);
  };

  // Scroll shadow
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  // ── Active link check (locale-aware) ──
  // next-intl prefixes paths: /en/lessons, /ti/demo, etc.
  // Strip the leading locale segment before comparing.
  const stripLocale = (p: string) =>
    p.replace(/^\/(en|ti)(\/|$)/, "/").replace(/\/$/, "") || "/";

  const normalised = stripLocale(pathname);

  const isActive = (href: string) => {
    if (href === "/") return normalised === "/";
    return normalised === href || normalised.startsWith(href + "/");
  };

  const links = [...NAV_LINKS, ...(user ? AUTH_NAV : [])];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-white/90 dark:bg-gray-950/90 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group"
              aria-label={siteConfig.name + " home"}
            >
              <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-lg bg-gradient-to-br from-emerald-600 to-cyan-600 text-sm font-black text-white shadow-sm transition-transform group-hover:scale-105" lang="ti" aria-hidden>ት</span>
              <span className="font-bold text-lg text-gray-900 dark:text-white hidden sm:block">
                {siteConfig.shortName}
              </span>
            </Link>

            {/* Desktop nav links */}
            <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30"
                      : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                >
                  {lang === "ti" ? link.labelTi : link.label}
                </Link>
              ))}
            </nav>

            {/* Right side controls */}
            <div className="flex items-center gap-1.5">
              <ThemeCycler />
              <LanguageSwitcher lang={lang} setLang={handleSetLang} />

              {/* Auth CTAs – desktop only */}
              <div className="hidden md:flex items-center gap-2 ml-1">
                {user ? (
                  <Link
                    href="/dashboard"
                    className="px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition"
                  >
                    {lang === "ti" ? "ዳሽቦርድ" : "Dashboard"}
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/auth/signin"
                      className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                      {lang === "ti" ? "እቶ" : "Sign In"}
                    </Link>
                    <Link
                      href="/auth/signup"
                      className="px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition shadow-sm shadow-emerald-200 dark:shadow-none"
                    >
                      {lang === "ti" ? "ጀምር" : "Get Started"}
                    </Link>
                  </>
                )}
              </div>

              {/* Hamburger – mobile only */}
              <button
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                className="md:hidden h-9 w-9 flex items-center justify-center rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile drawer ── */}
      <div
        id="mobile-nav"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-30 md:hidden transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />

        {/* Slide-in panel */}
        <nav
          aria-label="Mobile navigation"
          className={`absolute top-0 right-0 h-full w-72 bg-white dark:bg-gray-900 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Panel header */}
          <div className="flex items-center justify-between px-5 h-16 border-b border-gray-100 dark:border-gray-800 flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-emerald-600 to-cyan-600 text-xs font-black text-white" lang="ti" aria-hidden>ት</span>
              <span className="font-bold text-gray-900 dark:text-white text-sm">
                {siteConfig.shortName}
              </span>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="h-8 w-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Links */}
          <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30"
                    : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
                }`}
              >
                {lang === "ti" ? link.labelTi : link.label}
              </Link>
            ))}
          </div>

          {/* Auth CTA */}
          <div className="px-4 py-5 border-t border-gray-100 dark:border-gray-800 space-y-2 flex-shrink-0">
            {user ? (
              <Link
                href="/dashboard"
                className="block w-full text-center px-4 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition text-sm"
              >
                {lang === "ti" ? "ዳሽቦርድ" : "Dashboard"}
              </Link>
            ) : (
              <>
                <Link
                  href="/auth/signup"
                  className="block w-full text-center px-4 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition text-sm"
                >
                  {lang === "ti" ? "ጀምር" : "Get Started"}
                </Link>
                <Link
                  href="/auth/signin"
                  className="block w-full text-center px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition text-sm"
                >
                  {lang === "ti" ? "እቶ" : "Sign In"}
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>

      {/* Fixed header spacer — ensures content below isn't hidden under the bar */}
      <div className="h-16" aria-hidden="true" />
    </>
  );
}
