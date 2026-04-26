import {fontSans} from '@/lib/fonts';
import {cn} from '@/lib/utils';
import '@/styles/globals.css';
import {ThemeProvider} from '@/components/providers/theme-provider';
import {AuthProvider} from '@/components/auth/AuthProvider';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, setRequestLocale} from 'next-intl/server';

export default async function LocaleLayout({
  children,
  auth,
  params
}: {
  children: React.ReactNode;
  auth: React.ReactNode;
  params: {locale: string};
}) {
  setRequestLocale(params.locale);
  const messages = await getMessages();

  return (
    <html lang={params.locale} suppressHydrationWarning>
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          fontSans.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NextIntlClientProvider locale={params.locale} messages={messages}>
            <AuthProvider>{children}</AuthProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
