import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ServiceDetail from "@/components/Services/ServiceDetail";
import Loading from "../../loading";
import { getServiceBySlug, SERVICES_LIST } from "@/data/site";

export const metadata: Metadata = {
  title: "Service",
  description:
    "Professional mobile car detailing services brought directly to your driveway.",
};

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return SERVICES_LIST.map((service) => ({ slug: service.slug }));
}

async function ServiceDetailContent({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "serviceDetail" });
  const title = t(`items.${service.key}.title`);
  const description = t(`items.${service.key}.description`);

  return (
    <>
      <title>{`${title} | Onyx Detailing`}</title>
      <meta name="description" content={description} />
      <ServiceDetail slug={service.slug} />
    </>
  );
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
