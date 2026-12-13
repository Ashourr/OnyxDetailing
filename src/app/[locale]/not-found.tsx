"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "../../../i18n/navigation";
import {
  ICON_ARROW_LEFT,
  ICON_ARROW_RIGHT,
  ICON_CALENDAR_CHECK,
  ICON_HOUSE,
  ICON_IMAGES,
  ICON_PHONE,
  ICON_SPRAY_CAN,
  ICON_TAGS,
  Icon,
} from "@/components/Icons";

const quickLinks = [
  { href: "/services", key: "services", icon: ICON_SPRAY_CAN },
  { href: "/pricing", key: "pricing", icon: ICON_TAGS },
  { href: "/gallery", key: "gallery", icon: ICON_IMAGES },
  { href: "/contact", key: "contact", icon: ICON_PHONE },
] as const;

export default function LocaleNotFound() {
  const t = useTranslations("states.notFound");
  const locale = useLocale();
  const arrowIcon = locale === "ar" ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  return (
    <main className="relative min-h-[calc(100vh-4rem)] pt-28 pb-24 bg-onyx-bg bg-onyx-grid overflow-hidden flex items-center">
      {/* Ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[420px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, var(--onyx-icon) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 w-full">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
          {/* Giant stylized 404 display */}
          <div className="relative select-none">
            <span
              aria-hidden="true"
              className="block text-[7.5rem] sm:text-[10rem] font-extrabold leading-none tracking-tighter bg-gradient-to-b from-onyx-text via-onyx-text/70 to-onyx-icon/30 bg-clip-text text-transparent"
            >
              404
            </span>
            <span className="inline-flex items-center gap-2 -mt-4 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-onyx-icon/35 bg-onyx-surface/90 text-onyx-icon shadow-lg">
              {t("badge")}
            </span>
          </div>

          <div className="space-y-3 mt-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-onyx-text">
              {t("title")}
            </h1>
            <p className="text-base sm:text-lg text-onyx-muted leading-relaxed">
              {t("description")}
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_10px_28px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all"
            >
              <Icon icon={ICON_HOUSE} className="w-4 h-4" />
              <span>{t("goHome")}</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-surface text-onyx-text hover:border-onyx-icon/50 hover:bg-onyx-elevated transition-all"
            >
              <Icon
                icon={ICON_CALENDAR_CHECK}
                className="w-4 h-4 text-onyx-icon"
              />
              <span>{t("bookNow")}</span>
            </Link>
          </div>
        </div>

        {/* Helpful quick destinations */}
        <div className="mt-14 pt-10 border-t border-onyx-border/70">
          <p className="text-center text-xs font-semibold tracking-widest uppercase text-onyx-muted mb-6">
            {t("exploreLabel")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickLinks.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="group onyx-card rounded-2xl p-5 flex flex-col gap-3 hover:border-onyx-icon/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl border border-onyx-border bg-onyx-phone flex items-center justify-center text-onyx-icon group-hover:bg-onyx-icon/15 group-hover:border-onyx-icon/40 transition-colors">
                    <Icon icon={item.icon} className="w-4 h-4" />
                  </span>
                  <Icon
                    icon={arrowIcon}
                    className="w-3.5 h-3.5 text-onyx-muted group-hover:text-onyx-icon transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  />
                </div>

                <div>
                  <h2 className="text-base font-semibold text-onyx-text group-hover:text-onyx-icon transition-colors">
                    {t(`quickLinks.${item.key}.title`)}
                  </h2>
                  <p className="text-xs text-onyx-muted mt-1 leading-relaxed">
                    {t(`quickLinks.${item.key}.desc`)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
