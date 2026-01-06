import createMiddleware from "next-intl/middleware";
import { locales, defaultLocale } from "./i18n";

export default createMiddleware({
  locales,
  defaultLocale,
});

export const config = {
  // Skip all paths that should not be internationalized. This includes public
  // files and assets, as well as API routes.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
