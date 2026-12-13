import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import BookPage from "@/components/BookingForm/BookPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book your mobile auto detail in Phoenix in two minutes. No deposits or hidden travel fees.",
};

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = (await import(`../../../../messages/${locale}.json`)).default;

  return (
    <NextIntlClientProvider
      locale={locale}
      messages={{ contact: messages.contact, booking: messages.booking }}
    >
      <BookPage />
    </NextIntlClientProvider>
  );
}
