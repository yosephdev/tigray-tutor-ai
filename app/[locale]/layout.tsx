import type {ReactNode} from 'react';
import {ThemeProvider} from '@/components/providers/theme-provider';
import {AuthProvider} from '@/components/auth/AuthProvider';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, setRequestLocale} from 'next-intl/server';

export default async function LocaleLayout({
  children,
  auth,
  params
}: {
  children: ReactNode;
  auth: ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <NextIntlClientProvider locale={locale} messages={messages}>
        <AuthProvider>{children}{auth}</AuthProvider>
      </NextIntlClientProvider>
    </ThemeProvider>
  );
}
