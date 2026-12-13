import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import {
  ICON_ARROW_LEFT,
  ICON_ARROW_RIGHT,
  ICON_CIRCLE_CHECK,
  ICON_CLOCK,
  ICON_PHONE,
  Icon,
} from "@/components/Icons";
import { getServiceBySlug, SITE_CONFIG } from "@/data/site";

interface ServiceDetailProps {
  slug: string;
}

export default async function ServiceDetail({ slug }: ServiceDetailProps) {
  const service = getServiceBySlug(slug);
  if (!service) return null;

  const [t, locale] = await Promise.all([
    getTranslations("serviceDetail"),
    getLocale(),
  ]);
  const backArrow = locale === "ar" ? ICON_ARROW_RIGHT : ICON_ARROW_LEFT;

  const rawBody = t.raw(`items.${service.key}.body`);
  const rawIncluded = t.raw(`items.${service.key}.included`);

  const body = Array.isArray(rawBody) ? (rawBody as string[]) : [];
  const included = Array.isArray(rawIncluded) ? (rawIncluded as string[]) : [];

  const bookingHref = `/contact?service=${service.bookingKey}`;

  return (
    <main className="bg-onyx-bg">
      {/* ===== Hero ===== */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-onyx-grid opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        />

        <div className="relative max-w-7xl mx-auto px-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-onyx-muted hover:text-onyx-icon transition-colors mb-8"
          >
            <Icon icon={backArrow} className="w-3.5 h-3.5" />
            <span>{t("allServices")}</span>
          </Link>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="flex flex-col gap-5">
              <span className="inline-flex w-fit px-3.5 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
                {t("eyebrow")}
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-onyx-text">
                {t(`items.${service.key}.title`)}
              </h1>

              <p className="text-base sm:text-lg text-onyx-muted leading-relaxed max-w-xl">
                {t(`items.${service.key}.description`)}
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-1">
                <span className="inline-flex items-baseline gap-1.5 px-4 py-2 rounded-xl border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon text-sm font-semibold tabular-nums">
                  <span>{t("fromLabel")}</span>
                  <span className="text-lg font-bold">${service.price}</span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm text-onyx-text px-4 py-2 rounded-xl border border-onyx-border bg-onyx-surface">
                  <Icon icon={ICON_CLOCK} className="w-3.5 h-3.5 text-onyx-icon" />
                  {t(`items.${service.key}.duration`)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-3">
                <Link
                  href={bookingHref}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_10px_28px_var(--onyx-glow)] hover:opacity-95 hover:-translate-y-0.5 transition-all"
                >
                  {t("bookThisService")}
                </Link>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-surface text-onyx-text hover:border-onyx-icon/50 hover:bg-onyx-elevated transition-all"
                >
                  <Icon icon={ICON_PHONE} className="w-3.5 h-3.5 text-onyx-icon" />
                  {t("callCrew")}
                </a>
              </div>
            </div>

            <div className="relative w-full aspect-[4/4] lg:aspect-[4/5] rounded-3xl overflow-hidden border border-onyx-border bg-black max-w-md mx-auto lg:mx-0 lg:ms-auto shadow-2xl">
              <Image
                src={service.image}
                alt={t(`items.${service.key}.title`)}
                fill
                sizes="(max-width: 1024px) calc(100vw - 2rem), 448px"
                className="object-cover"
                preload
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== Body + Quick Facts ===== */}
      <section className="pb-20 lg:pb-28 cv-auto">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-start">
            <div className="flex flex-col gap-5">
              {body.map((p, i) => (
                <p
                  key={i}
                  className="text-base lg:text-lg text-onyx-muted leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>

            <aside className="onyx-card lg:sticky lg:top-24 flex flex-col gap-5 p-6 sm:p-7 rounded-3xl">
              <h2 className="text-lg font-bold text-onyx-text">
                {t("includedTitle")}
              </h2>

              <ul className="flex flex-col gap-3">
                {included.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-[15px] text-onyx-text/90 leading-relaxed"
                  >
                    <Icon
                      icon={ICON_CIRCLE_CHECK}
                      className="w-4 h-4 text-onyx-icon mt-1 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-2.5 pt-4 border-t border-onyx-border">
                <Row label={t("startsAt")} value={`$${service.price}`} strong />
                <Row
                  label={t("typicalTime")}
                  value={t(`items.${service.key}.duration`)}
                />
                <Row label={t("where")} value={t("whereValue")} />
              </div>

              <Link
                href={bookingHref}
                className="inline-flex items-center justify-center w-full px-5 py-3.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_10px_25px_var(--onyx-glow)] hover:opacity-95 transition-opacity"
              >
                {t("bookAVisit")}
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="pb-20 lg:pb-28 cv-auto">
        <div className="max-w-5xl mx-auto px-4">
          <div className="onyx-card rounded-3xl p-8 sm:p-12 text-center flex flex-col items-center gap-5">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-onyx-text">
              {t("ctaTitle")}
            </h2>
            <p className="text-base sm:text-lg text-onyx-muted max-w-2xl">
              {t("ctaDescription")}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
              <Link
                href={bookingHref}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_10px_28px_var(--onyx-glow)] hover:opacity-95 transition-opacity"
              >
                {t("bookOnline")}
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:border-onyx-icon/50 transition-colors"
              >
                <Icon icon={ICON_PHONE} className="w-3.5 h-3.5 text-onyx-icon" />
                {t("callCrew")}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Row({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 text-[15px]">
      <span className="text-onyx-muted">{label}</span>
      <span
        className={
          strong
            ? "font-bold tabular-nums text-onyx-icon"
            : "font-medium text-onyx-text"
        }
      >
        {value}
      </span>
    </div>
  );
}
