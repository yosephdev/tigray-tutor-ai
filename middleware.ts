import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'ti'],

  // If this locale is matched, pathnames work without a prefix (e.g. `/`)
  defaultLocale: 'en'
});

export const config = {
  // Skip all paths that should not be internationalized. This includes public
  // files and assets, as well as API routes.
  matcher: ['/((?!api|_next|.*\\..*).*)']
};
