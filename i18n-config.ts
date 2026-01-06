
export const i18n = {
  defaultLocale: "en",
  locales: ["en", "ti"],
} as const;

export type Locale = (typeof i18n)["locales"][number];
