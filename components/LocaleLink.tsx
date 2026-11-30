'use client';

import NextLink from 'next/link';
import type { ComponentProps } from 'react';
import { usePathname } from 'next/navigation';

type LocaleLinkProps = ComponentProps<typeof NextLink>;

const LOCALE_PREFIX = /^\/(en|ti)(?=\/|$)/;

export default function LocaleLink({ href, ...props }: LocaleLinkProps) {
  const pathname = usePathname();
  const locale = pathname.match(LOCALE_PREFIX)?.[1] ?? 'en';

  const localizedHref =
    typeof href === 'string' && href.startsWith('/') && !LOCALE_PREFIX.test(href)
      ? href === '/'
        ? `/${locale}`
        : `/${locale}${href}`
      : href;

  return <NextLink href={localizedHref} {...props} />;
}