/** @type {import('next').NextConfig} */
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
  fallbacks: {
    // Routes are locale-prefixed; precache the concrete page rather than a redirect.
    document: '/en/offline',
  },
});

const withNextIntl = require('next-intl/plugin')('./i18n.ts');

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  // Microphone is used by voice input in the tutor chat.
  { key: 'Permissions-Policy', value: 'camera=(), geolocation=(), microphone=(self)' },
];

module.exports = withNextIntl(
  withPWA({
    poweredByHeader: false,
    eslint: {
      ignoreDuringBuilds: true,
    },
    async headers() {
      return [{ source: '/:path*', headers: securityHeaders }];
    },
  })
);
