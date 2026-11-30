"use client";

import React, { useState, useEffect } from "react";
import Link from "@/components/LocaleLink";
import { AppShell } from "@/components/layout/AppShell";
import {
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
  Shield,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";
import { offlineStorage } from "@/lib/offline-storage";

// ─── Types ─────────────────────────────────────────────────────────────────────
type Lang = "en" | "ti";
type ThemeOption = "light" | "dark" | "system";

// ─── Sub-components ────────────────────────────────────────────────────────────
function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800">
        <h2 className="font-semibold text-gray-900 dark:text-white">{title}</h2>
        {description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {description}
          </p>
        )}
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
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{sub}</div>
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
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
        checked ? "bg-emerald-600" : "bg-gray-200 dark:bg-gray-700"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

// ─── Cached content mock ───────────────────────────────────────────────────────
const CACHED_ITEMS = [
  { id: "1", name: "Mathematics – Grades 8–10", size: "12.4 MB" },
  { id: "2", name: "Science – Grade 9", size: "8.1 MB" },
  { id: "3", name: "English – Grade 10", size: "5.6 MB" },
];

const THEME_OPTIONS: { value: ThemeOption; label: string; Icon: React.ElementType }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark",  label: "Dark",  Icon: Moon },
  { value: "system",label: "System",Icon: Monitor },
];

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted]           = useState(false);
  const [lang, setLang]                 = useState<Lang>("en");
  const [notifications, setNotifications] = useState(true);
  const [autoSync, setAutoSync]         = useState(true);
  const [saveConfirm, setSaveConfirm]   = useState(false);
  const [cleared, setCleared]           = useState<string | null>(null);
  const [isSaving, setIsSaving]         = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("tt-lang") as Lang | null;
    if (stored === "en" || stored === "ti") setLang(stored);
    const notif = localStorage.getItem("tt-notifications");
    if (notif !== null) setNotifications(notif === "true");
    const sync = localStorage.getItem("tt-autosync");
    if (sync !== null) setAutoSync(sync === "true");
  }, []);

  const handleLangChange = (l: Lang) => {
    setLang(l);
    localStorage.setItem("tt-lang", l);
  };

  const handleSave = async () => {
    setIsSaving(true);
    localStorage.setItem("tt-notifications", String(notifications));
    localStorage.setItem("tt-autosync", String(autoSync));
    // Simulate async save (e.g. Firestore)
    await new Promise((r) => setTimeout(r, 400));
    setIsSaving(false);
    setSaveConfirm(true);
    toast.success("Settings saved!");
    setTimeout(() => setSaveConfirm(false), 2500);
  };

  const handleClearItem = (id: string, name: string) => {
    setCleared(id);
    toast.success(`"${name}" cleared`);
    setTimeout(() => setCleared(null), 2000);
  };

  const handleClearAll = async () => {
    if (!confirm("Clear all cached content? This removes offline lessons.")) return;
    try {
      const cacheNames = await caches.keys();
      await Promise.all(cacheNames.map((n) => caches.delete(n)));
      toast.success("All cached content cleared");
    } catch {
      toast.error("Failed to clear cache");
    }
  };

  const handleExport = () => {
    toast.success("Your data export will be emailed to you shortly.");
  };

  const handleDeleteAccount = () => {
    if (confirm("Are you sure? This is permanent and cannot be undone.")) {
      toast.error("Account deletion is not yet available. Contact support@ternafit.org.");
    }
  };

  return (
    <AppShell title="Settings">
    <div className="max-w-2xl mx-auto py-6 px-4 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Manage your preferences, language, and offline content.
        </p>
      </div>

      {/* ── Appearance ── */}
      <SectionCard title="Appearance" description="Customise how the app looks and feels">
        <div className="px-5 py-4">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-3">
            Theme
          </p>
          <div className="grid grid-cols-3 gap-2">
            {THEME_OPTIONS.map(({ value, label, Icon }) => (
              <button
                key={value}
                onClick={() => setTheme(value)}
                aria-pressed={mounted && theme === value}
                aria-label={`${label} theme`}
                className={`flex flex-col items-center gap-2 py-3 rounded-xl border text-xs font-medium transition ${
                  mounted && theme === value
                    ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                    : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-emerald-300 dark:hover:border-emerald-700"
                }`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </SectionCard>

      {/* ── Language ── */}
      <SectionCard title="Language" description="Choose your interface language">
        <SettingRow icon={Globe} label="Display Language" sub="Applies to menus and UI text">
          <div className="flex gap-2">
            {(
              [
                { value: "en" as Lang, label: "English" },
                { value: "ti" as Lang, label: "ትግርኛ" },
              ]
            ).map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleLangChange(opt.value)}
                aria-pressed={lang === opt.value}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  lang === opt.value
                    ? "bg-emerald-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </SettingRow>
      </SectionCard>

      {/* ── Notifications ── */}
      <SectionCard title="Notifications" description="Control reminders and alerts">
        <SettingRow
          icon={notifications ? Bell : BellOff}
          label="Push Notifications"
          sub="Daily study reminders and progress updates"
        >
          <Toggle
            checked={notifications}
            onChange={setNotifications}
            label="Toggle push notifications"
          />
        </SettingRow>
      </SectionCard>

      {/* ── Offline & Storage ── */}
      <SectionCard title="Offline & Storage" description="Manage downloaded content and sync">
        <SettingRow icon={Wifi} label="Auto-sync" sub="Sync progress when internet reconnects">
          <Toggle checked={autoSync} onChange={setAutoSync} label="Toggle auto-sync" />
        </SettingRow>

        <div className="px-5 py-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-gray-500" />
              Downloaded Lessons
            </p>
            <button className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">
              Download More
            </button>
          </div>

          <div className="space-y-2">
            {CACHED_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-400">{item.size}</p>
                </div>
                {cleared === item.id ? (
                  <span className="flex items-center gap-1 text-xs text-green-500 font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Cleared
                  </span>
                ) : (
                  <button
                    onClick={() => handleClearItem(item.id, item.name)}
                    className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 dark:hover:text-red-400 transition ml-3 flex-shrink-0"
                    aria-label={`Clear ${item.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Clear
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
            <span>Total used: 26.1 MB</span>
            <button
              onClick={handleClearAll}
              className="text-red-500 hover:text-red-700 dark:hover:text-red-400 transition font-semibold"
            >
              Clear All Downloads
            </button>
          </div>
        </div>
      </SectionCard>

      {/* ── Account ── */}
      <SectionCard title="Account" description="Profile, security, and account actions">
        {[
          {
            icon: User,
            label: "Edit Profile",
            sub: "Name, photo, grade level",
            href: "/settings",
          },
          {
            icon: Lock,
            label: "Change Password",
            sub: "Update your login password",
            href: "/auth/forgot-password",
          },
        ].map(({ icon: Icon, label, sub, href }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition group"
          >
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gray-50 dark:bg-gray-800 group-hover:bg-gray-100 dark:group-hover:bg-gray-700 flex items-center justify-center transition flex-shrink-0">
                <Icon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">{label}</div>
                <div className="text-xs text-gray-400 dark:text-gray-500">{sub}</div>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-300 dark:text-gray-600 group-hover:text-gray-500 dark:group-hover:text-gray-400 transition" />
          </Link>
        ))}
      </SectionCard>

      {/* ── Data & Privacy ── */}
      <SectionCard title="Data & Privacy" description="Control your data">
        <div className="px-5 py-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center flex-shrink-0">
                <Download className="h-4 w-4 text-gray-500 dark:text-gray-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Download My Data</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">Get a copy of your learning history</p>
              </div>
            </div>
            <button
              onClick={handleExport}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            >
              Export
            </button>
          </div>

          <div className="border-t border-gray-100 dark:border-gray-800 pt-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0">
                <Shield className="h-4 w-4 text-red-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-red-600 dark:text-red-400">Delete Account</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">Permanently removes all your data</p>
              </div>
            </div>
            <button
              onClick={handleDeleteAccount}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition"
            >
              Delete
            </button>
          </div>
        </div>
      </SectionCard>

      {/* ── Save button ── */}
      <div className="flex justify-end pb-8">
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition text-sm disabled:opacity-60"
        >
          {saveConfirm ? (
            <><CheckCircle2 className="h-4 w-4" /> Saved!</>
          ) : isSaving ? (
            "Saving…"
          ) : (
            <><Save className="h-4 w-4" /> Save Changes</>
          )}
        </Button>
      </div>
    </div>
    </AppShell>
  );
}
