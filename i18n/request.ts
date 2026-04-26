import { getRequestConfig } from "next-intl/server";

export const locales = ["en", "ti"] as const;
export const defaultLocale = "en" as const;
export type Locale = (typeof locales)[number];

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale: string = locales.includes(requested as Locale)
    ? (requested as string)
    : defaultLocale;

  return {
    locale,
    messages: (await import(`../locales/${locale}.json`)).default,
  };
});
