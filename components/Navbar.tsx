"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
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

const NAV_LINKS = [
  { label: "Home", labelTi: "መእተዊ", href: "/" },
  { label: "Lessons", labelTi: "ትምህርቲ", href: "/lessons" },
  { label: "Demo", labelTi: "ፈተና", href: "/demo" },
];

const AUTH_LINKS = [
  { label: "Dashboard", labelTi: "ዳሽቦርድ", href: "/dashboard" },
];

type Lang = "en" | "ti";
type ThemeMode = "light" | "dark" | "system";

function ThemeCycler() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-9 w-9" />;

  const cycle = () => {
    if (theme === "system") setTheme("light");
    else if (theme === "light") setTheme("dark");
    else setTheme("system");
  };

  const Icon =
    theme === "system" ? Monitor : resolvedTheme === "dark" ? Moon : Sun;

  return (
    <button
      onClick={cycle}
      className="h-9 w-9 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      aria-label="Toggle theme"
    >
      <Icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
    </button>
  );
}

function LanguageSwitcher({
  lang,
  setLang,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 h-9 px-3 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
      >
        <Globe className="h-4 w-4" />
        <span>{lang === "en" ? "EN" : "ትግ"}</span>
        <ChevronDown className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 mt-1 w-40 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-xl z-50 py-1 overflow-hidden"
        >
          {(
            [
              { value: "en", label: "English" },
              { value: "ti", label: "ትግርኛ (Tigrinya)" },
            ] as { value: Lang; label: string }[]
          ).map((opt) => (
            <button
              key={opt.value}
              role="option"
              aria-selected={lang === opt.value}
              onClick={() => {
                setLang(opt.value);
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 text-sm transition ${
                lang === opt.value
                  ? "text-indigo-600 dark:text-indigo-400 font-semibold bg-indigo-50 dark:bg-indigo-900/30"
                  : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<Lang>("en");

  // Persist language preference
  useEffect(() => {
    const stored = localStorage.getItem("tt-lang") as Lang | null;
    if (stored === "en" || stored === "ti") setLang(stored);
  }, []);

  const handleSetLang = (l: Lang) => {
    setLang(l);
    localStorage.setItem("tt-lang", l);
  };

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "/en" || pathname === "/ti";
    return pathname.startsWith(href);
  };

  const links = [...NAV_LINKS, ...(user ? AUTH_LINKS : [])];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 dark:bg-gray-950/90 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-gray-900 dark:text-white hover:opacity-80 transition"
              aria-label={siteConfig.name}
            >
              <GraduationCap className="h-7 w-7 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
              <span className="text-lg hidden sm:block">{siteConfig.shortName}</span>
            </Link>

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                    isActive(link.href)
                      ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30"
                      : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                  aria-current={isActive(link.href) ? "page" : undefined}
                >
                  {lang === "ti" ? link.labelTi : link.label}
                </Link>
              ))}
            </nav>

            {/* Right controls */}
            <div className="flex items-center gap-1.5">
              <ThemeCycler />
              <LanguageSwitcher lang={lang} setLang={handleSetLang} />

              {/* Auth CTAs – desktop */}
              <div className="hidden md:flex items-center gap-2 ml-2">
                {user ? (
                  <Link
                    href="/dashboard"
                    className="px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition"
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
                      className="px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition"
                    >
                      {lang === "ti" ? "ጀምር" : "Get Started"}
                    </Link>
                  </>
                )}
              </div>

              {/* Hamburger */}
              <button
                onClick={() => setMobileOpen((o) => !o)}
                className="md:hidden h-9 w-9 flex items-center justify-center rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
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

        {/* Panel */}
        <nav
          className={`absolute top-0 right-0 h-full w-72 bg-white dark:bg-gray-900 shadow-2xl flex flex-col transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
          aria-label="Mobile navigation"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 h-16 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-indigo-600" />
              <span className="font-bold text-gray-900 dark:text-white">{siteConfig.shortName}</span>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="h-8 w-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Links */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition ${
                  isActive(link.href)
                    ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30"
                    : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
                }`}
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {lang === "ti" ? link.labelTi : link.label}
              </Link>
            ))}
          </div>

          {/* Auth CTA */}
          <div className="px-4 py-5 border-t border-gray-100 dark:border-gray-800 space-y-2">
            {user ? (
              <Link
                href="/dashboard"
                className="block w-full text-center px-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
              >
                {lang === "ti" ? "ዳሽቦርድ" : "Dashboard"}
              </Link>
            ) : (
              <>
                <Link
                  href="/auth/signup"
                  className="block w-full text-center px-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
                >
                  {lang === "ti" ? "ጀምር" : "Get Started"}
                </Link>
                <Link
                  href="/auth/signin"
                  className="block w-full text-center px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                >
                  {lang === "ti" ? "እቶ" : "Sign In"}
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>

      {/* Spacer so content doesn't sit under fixed header */}
      <div className="h-16" aria-hidden />
    </>
  );
}
