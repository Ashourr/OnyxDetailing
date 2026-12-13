import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import PricingPage from "@/components/Pricing/PricingPage";
import BookDetail from "@/components/BookDetail/BookDetail";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Honest mobile detailing pricing by vehicle size with zero hidden travel fees.",
};

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = (await import(`../../../../messages/${locale}.json`)).default;

  return (
    <main className="bg-onyx-bg">
      <NextIntlClientProvider
        locale={locale}
        messages={{ pricing: messages.pricing }}
      >
        <PricingPage />
      </NextIntlClientProvider>
      <BookDetail />
    </main>
  );
}
