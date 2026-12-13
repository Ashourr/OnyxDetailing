"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import PageHeader from "../PageHeader/PageHeader";
import BookingFormSection from "./BookingFormSection";

function BookingFormWithQuery() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") ?? undefined;
  return <BookingFormSection initialService={serviceParam} />;
}

export default function ContactPage() {
  const t = useTranslations("contact");

  return (
    <main className="bg-onyx-bg">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />
      <Suspense fallback={<BookingFormSection />}>
        <BookingFormWithQuery />
      </Suspense>
    </main>
  );
}
