import { getRequestConfig } from "next-intl/server";

export const locales = ["en", "ti"];
export const defaultLocale = "en";

export default getRequestConfig(async ({ locale }) => {
  const resolvedLocale = locales.includes(locale as any) ? locale : defaultLocale;

  return {
    locale: resolvedLocale,
    messages: (await import(`./locales/${resolvedLocale}.json`)).default,
  };
});
