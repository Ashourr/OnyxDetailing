import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import WhySection from "@/components/Why/WhySection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Two people, one mobile studio van, and shop-quality detailing standards across Phoenix since 2019.",
};

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <WhySection />;
}
