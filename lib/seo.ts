import type { Metadata } from "next";

// Canonical + English/Tigrinya alternates for a public page, so Google treats
// /en/x and /ti/x as language versions of one page instead of duplicates.
export async function pageAlternates(
  params: Promise<{ locale: string }>,
  path: string
): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { en: `/en${path}`, ti: `/ti${path}`, "x-default": `/en${path}` },
    },
  };
}

// Sign-in, sign-up and signed-in app screens have nothing for search results.
export const noIndex: Metadata = { robots: { index: false, follow: true } };
