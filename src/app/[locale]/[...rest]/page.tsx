import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "../../../../i18n/routing";

export const instant = false;

interface CatchAllProps {
  params: Promise<{ locale: string; rest: string[] }>;
}

export default async function CatchAllNotFoundPage({
  params,
}: CatchAllProps) {
  const { locale } = await params;

  if (hasLocale(routing.locales, locale)) {
    setRequestLocale(locale);
  }

  notFound();
}
