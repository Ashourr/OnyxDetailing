import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import BlogPage from "@/components/Blog/BlogPage";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Straight answers about car paint care, interiors, ceramic coating, and surviving the Arizona sun.",
};

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BlogPage />;
}
