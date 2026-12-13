import type { ReactNode } from "react";
import Script from "next/script";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "../../../i18n/routing";
import Navbar from "@/components/navber/Navbar";
import Footer from "@/components/Footer/Footer";
import FloatingActions from "@/components/FloatingActions/FloatingActions";
import PwaRegister from "@/components/PwaRegister";

export const instant = false;

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  preload: false,
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
  preload: false,
});

const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem('theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const isRtl = locale === "ar";
  const messages = (await import(`../../../messages/${locale}.json`)).default;
  const layoutMessages = {
    navbar: messages.navbar,
    states: messages.states,
  };

  return (
    <html
      lang={locale}
      dir={isRtl ? "rtl" : "ltr"}
      data-theme="dark"
      suppressHydrationWarning
      className={isRtl ? cairo.variable : jakarta.variable}
      style={
        {
          "--font-active": isRtl
            ? "var(--font-cairo), system-ui, sans-serif"
            : "var(--font-jakarta), system-ui, sans-serif",
        } as React.CSSProperties
      }
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-onyx-bg text-onyx-text antialiased"
      >
        <Script id="onyx-theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <NextIntlClientProvider locale={locale} messages={layoutMessages}>
          <PwaRegister />
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <FloatingActions />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
