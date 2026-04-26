"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Sun,
  Moon,
  Monitor,
  Globe,
  Wifi,
  HardDrive,
  Trash2,
  Download,
  CheckCircle2,
  Bell,
  BellOff,
  User,
  Lock,
  ChevronRight,
  Save,
} from "lucide-react";
import { useTheme } from "next-themes";

// ─── Types ─────────────────────────────────────────────────────────────────────
type Lang = "en" | "ti";
type ThemeOption = "light" | "dark" | "system";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-gray-100 dark:border-gray-800">
        <h2 className="font-semibold text-sm text-gray-900 dark:text-white uppercase tracking-wide">
          {title}
        </h2>
      </div>
      <div className="divide-y divide-gray-100 dark:divide-gray-800">{children}</div>
    </div>
  );
}

function SettingRow({
  icon: Icon,
  label,
  sub,
  children,
}: {
  icon: React.ElementType;
  label: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between px-5 py-4 gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-9 w-9 rounded-xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center flex-shrink-0">
          <Icon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-medium text-gray-900 dark:text-white">{label}</div>
          {sub && (
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 truncate">{sub}</div>
          )}
        </div>
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
        checked ? "bg-indigo-600" : "bg-gray-200 dark:bg-gray-700"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

// ─── Offline storage mock ─────────────────────────────────────────────────────
const CACHED_SUBJECTS = [
  { name: "Mathematics – Grades 8–10", size: "12.4 MB" },
  { name: "Science – Grade 9", size: "8.1 MB" },
  { name: "English – Grade 10", size: "5.6 MB" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [notifications, setNotifications] = useState(true);
  const [autoSync, setAutoSync] = useState(true);
  const [saveConfirm, setSaveConfirm] = useState(false);
  const [cleared, setCleared] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("tt-lang") as Lang | null;
    if (stored === "en" || stored === "ti") setLang(stored);
  }, []);

  const handleLangChange = (l: Lang) => {
    setLang(l);
    localStorage.setItem("tt-lang", l);
  };

  const handleSave = () => {
    setSaveConfirm(true);
    setTimeout(() => setSaveConfirm(false), 2500);
  };

  const handleClear = (name: string) => {
    setCleared(name);
    setTimeout(() => setCleared(null), 2000);
  };

  const THEME_OPTIONS: { value: ThemeOption; label: string; icon: React.ElementType }[] = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4 max-w-2xl">
          <Link
            href="/dashboard"
            className="h-8 w-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Back"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <h1 className="font-bold text-gray-900 dark:text-white">Settings</h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl space-y-6">

        {/* ── Appearance ── */}
        <SectionCard title="Appearance">
          <div className="px-5 py-4">
            <div className="text-sm font-medium text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Sun className="h-4 w-4 text-gray-500" /> Theme
            </div>
            <div className="grid grid-cols-3 gap-2">
              {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  onClick={() => setTheme(value)}
                  className={`flex flex-col items-center gap-2 py-3 rounded-xl border text-xs font-medium transition ${
                    mounted && theme === value
                      ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400"
                      : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600"
                  }`}
                  aria-pressed={mounted && theme === value}
                  aria-label={`${label} theme`}
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </SectionCard>

        {/* ── Language ── */}
        <SectionCard title="Language">
          <SettingRow icon={Globe} label="Interface Language" sub="Choose your preferred language">
            <div className="flex gap-2">
              {(
                [
                  { value: "en", label: "English" },
                  { value: "ti", label: "ትግርኛ" },
                ] as { value: Lang; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleLangChange(opt.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                    lang === opt.value
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                  aria-pressed={lang === opt.value}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </SettingRow>
        </SectionCard>

        {/* ── Notifications ── */}
        <SectionCard title="Notifications">
          <SettingRow
            icon={notifications ? Bell : BellOff}
            label="Push Notifications"
            sub="Lesson reminders and progress updates"
          >
            <Toggle
              checked={notifications}
              onChange={setNotifications}
              label="Toggle notifications"
            />
          </SettingRow>
        </SectionCard>

        {/* ── Offline & Storage ── */}
        <SectionCard title="Offline & Storage">
          <SettingRow
            icon={Wifi}
            label="Auto-sync"
            sub="Sync progress automatically when online"
          >
            <Toggle checked={autoSync} onChange={setAutoSync} label="Toggle auto-sync" />
          </SettingRow>

          <div className="px-5 py-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2">
                <HardDrive className="h-4 w-4 text-gray-500" /> Downloaded Lessons
              </div>
              <button className="text-xs text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
                Download More
              </button>
            </div>
            <div className="space-y-2">
              {CACHED_SUBJECTS.map((s) => (
                <div
                  key={s.name}
                  className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3 text-sm"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-gray-800 dark:text-gray-200 truncate">
                      {s.name}
                    </div>
                    <div className="text-xs text-gray-400">{s.size}</div>
                  </div>
                  {cleared === s.name ? (
                    <span className="text-xs text-green-500 font-medium flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Cleared
                    </span>
                  ) : (
                    <button
                      onClick={() => handleClear(s.name)}
                      className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 dark:hover:text-red-400 transition"
                      aria-label={`Clear ${s.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Clear
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
              <span>Total: 26.1 MB used</span>
              <button className="text-red-500 hover:text-red-700 transition font-medium">
                Clear All Downloads
              </button>
            </div>
          </div>
        </SectionCard>

        {/* ── Account ── */}
        <SectionCard title="Account">
          {[
            { icon: User, label: "Edit Profile", sub: "Name, photo, grade", href: "/profile" },
            { icon: Lock, label: "Change Password", sub: "Update your password", href: "/auth/reset-password" },
          ].map(({ icon: Icon, label, sub, href }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition group"
            >
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-gray-50 dark:bg-gray-800 group-hover:bg-gray-100 dark:group-hover:bg-gray-700 flex items-center justify-center transition">
                  <Icon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{label}</div>
                  <div className="text-xs text-gray-400">{sub}</div>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition" />
            </Link>
          ))}
        </SectionCard>

        {/* ── Save ── */}
        <div className="flex justify-end pb-8">
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition text-sm"
            aria-live="polite"
          >
            {saveConfirm ? (
              <>
                <CheckCircle2 className="h-4 w-4" /> Saved!
              </>
            ) : (
              <>
                <Save className="h-4 w-4" /> Save Changes
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
