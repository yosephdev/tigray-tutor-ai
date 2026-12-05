import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { fontSans } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tutor.ternafit.org"),
  title: {
    default: "Tigray Tutor AI | Learn in Tigrinya and English",
    template: "%s | Tigray Tutor AI",
  },
  description: "A bilingual, offline-ready AI learning platform for Tigray students, with lessons and study support for Grades 1-12.",
  applicationName: "Tigray Tutor AI",
  keywords: ["Tigray", "Tigrinya", "ትግርኛ", "AI tutor", "education", "Ternafit", "offline learning", "Tigray students", "Grades 1-12"],
  publisher: "Ternafit",
  openGraph: {
    type: "website", url: "/", siteName: "Tigray Tutor AI",
    title: "Tigray Tutor AI | Learn in Tigrinya and English",
    description: "Bilingual, offline-ready learning and AI study support for Tigray students.",
    images: [{ url: "/preview.png", width: 1200, height: 630, alt: "Tigray Tutor AI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tigray Tutor AI | Learn in Tigrinya and English",
    description: "Bilingual, offline-ready learning for Tigray students.",
    images: ["/preview.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
  ],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale().catch(() => "en");

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-title" content="Tigray Tutor AI" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
      </head>
      <body className={cn("min-h-screen bg-background font-sans antialiased", fontSans.variable)}>
        <a href="#main-content" className="sr-only z-[100] rounded-lg bg-emerald-600 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
