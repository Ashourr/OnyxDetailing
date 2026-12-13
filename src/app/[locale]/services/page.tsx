import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import ServicesPage from "@/components/Services/ServicesPage";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Mobile exterior detailing, interior deep cleaning, paint correction, and ceramic coating at your doorstep.",
};

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ServicesPage />;
}
