import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import BeforeAfterSliderPage from "@/components/BeforeAfterSlider/BeforeAfterSliderPage";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Real before and after detailing transformations completed in Phoenix driveways.",
};

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BeforeAfterSliderPage />;
}
