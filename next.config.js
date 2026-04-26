/** @type {import('next').NextConfig} */
const withPWA = require('next-pwa')({
  dest: 'public',
  fallbacks: {
    document: '/offline',
  },
})

const withNextIntl = require('next-intl/plugin')('./i18n.ts');

module.exports = withNextIntl(
  withPWA({
    // next.js config
    eslint: {
      ignoreDuringBuilds: true,
    },
  })
);
