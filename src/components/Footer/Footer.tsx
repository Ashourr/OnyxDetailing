import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import {
  ICON_ARROW_LEFT,
  ICON_ARROW_RIGHT,
  ICON_ENVELOPE,
  ICON_LOCATION_DOT,
  ICON_PHONE,
  Icon,
} from "@/components/Icons";
import logo from "../../../public/images/logo.webp";
import { SERVICES_LIST, SITE_CONFIG } from "@/data/site";

const pageLinks = [
  { href: "/", key: "home" },
  { href: "/services", key: "services" },
  { href: "/pricing", key: "pricing" },
  { href: "/gallery", key: "gallery" },
  { href: "/about", key: "about" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

export default async function Footer() {
  const [t, locale] = await Promise.all([
    getTranslations("footer"),
    getLocale(),
  ]);
  const arrowIcon = locale === "ar" ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  return (
    <footer className="relative border-t border-onyx-border bg-onyx-surface/60 cv-auto">
      {/* Subtle top cyan accent shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-onyx-icon/40 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 pt-14 pb-24 lg:py-16">
        {/* ===== Top ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.65fr_1fr_1fr_1.1fr] gap-10 lg:gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="inline-flex items-center gap-2.5 w-fit">
              <Image
                src={logo}
                alt="Onyx Detailing"
                width={40}
                height={40}
                sizes="40px"
                className="w-10 h-10 rounded-xl object-cover border border-onyx-border shadow-sm"
              />
              <p className="text-lg font-medium text-onyx-text">
                <span className="font-bold text-onyx-text">
                  {t("brand.main")}{" "}
                </span>
                <span className="text-onyx-muted">{t("brand.sub")}</span>
              </p>
            </Link>

            <p className="text-sm sm:text-[15px] leading-relaxed text-onyx-muted max-w-sm">
              {t("description")}
            </p>

            <div className="flex flex-col gap-2.5 mt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2.5 text-sm sm:text-[15px] text-onyx-muted hover:text-onyx-text transition-colors w-fit"
              >
                <span className="w-8 h-8 rounded-lg border border-onyx-border bg-onyx-bg flex items-center justify-center text-onyx-icon shrink-0">
                  <Icon icon={ICON_PHONE} className="w-3.5 h-3.5" />
                </span>
                <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2.5 text-sm sm:text-[15px] text-onyx-muted hover:text-onyx-text transition-colors w-fit"
              >
                <span className="w-8 h-8 rounded-lg border border-onyx-border bg-onyx-bg flex items-center justify-center text-onyx-icon shrink-0">
                  <Icon icon={ICON_ENVELOPE} className="w-3.5 h-3.5" />
                </span>
                <span dir="ltr">{SITE_CONFIG.email}</span>
              </a>

              <p className="inline-flex items-center gap-2.5 text-sm sm:text-[15px] text-onyx-muted">
                <span className="w-8 h-8 rounded-lg border border-onyx-border bg-onyx-bg flex items-center justify-center text-onyx-icon shrink-0">
                  <Icon icon={ICON_LOCATION_DOT} className="w-3.5 h-3.5" />
                </span>
                <span>{t("location")}</span>
              </p>
            </div>
          </div>

          {/* Pages */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-onyx-icon mb-4">
              {t("pages")}
            </p>
            <ul className="flex flex-col gap-2.5">
              {pageLinks.map((l) => (
                <li key={l.key}>
                  <Link
                    href={l.href}
                    className="text-sm sm:text-[15px] text-onyx-muted hover:text-onyx-text transition-colors"
                  >
                    {t(`links.${l.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-onyx-icon mb-4">
              {t("servicesLabel")}
            </p>
            <ul className="flex flex-col gap-2.5">
              {SERVICES_LIST.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm sm:text-[15px] text-onyx-muted hover:text-onyx-text transition-colors"
                  >
                    {t(`services.${s.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Quick CTA */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-onyx-icon mb-4">
              {t("hoursLabel")}
            </p>
            <ul className="flex flex-col gap-2.5 text-sm sm:text-[15px] text-onyx-muted">
              <li>{t("hours.weekdays")}</li>
              <li>{t("hours.saturday")}</li>
              <li>{t("hours.sunday")}</li>
            </ul>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 mt-6 px-4 py-2.5 rounded-xl text-sm font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-primary hover:text-onyx-primary-text hover:border-transparent transition-all"
            >
              <span>{t("bookCta")}</span>
              <Icon
                icon={arrowIcon}
                className="w-3 h-3 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {/* ===== Bottom ===== */}
        <div className="mt-12 pt-6 border-t border-onyx-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-onyx-muted">
          <p>{t("copyright")}</p>
          <p>{t("tagline")}</p>
        </div>
      </div>
    </footer>
  );
}
