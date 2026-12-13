import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import {
  ICON_ARROW_LEFT,
  ICON_ARROW_RIGHT,
  ICON_CIRCLE_CHECK,
  Icon,
} from "@/components/Icons";
import ScrollReveal from "@/components/ScrollReveal";
import whyImage from "../../../public/images/why-onyx.webp";

const features = ["home", "water", "licensed", "approval"] as const;
const stats = ["cars", "years", "rating"] as const;

export default async function WhySection() {
  const [t, locale] = await Promise.all([
    getTranslations("why"),
    getLocale(),
  ]);
  const arrowIcon = locale === "ar" ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  return (
    <section className="relative py-20 lg:py-28 bg-onyx-bg overflow-hidden cv-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          {/* ===== Image ===== */}
          <ScrollReveal className="relative order-last lg:order-first h-full min-h-[320px]">
            {/* Pure radial glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-3xl opacity-20"
              style={{
                background:
                  "radial-gradient(circle, var(--onyx-icon) 0%, transparent 70%)",
              }}
            />

            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-onyx-border bg-black shadow-2xl">
              <Image
                src={whyImage}
                alt={t("imageAlt")}
                fill
                sizes="(max-width: 1024px) calc(100vw - 2rem), 580px"
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          {/* ===== Content ===== */}
          <ScrollReveal delayMs={80} className="flex flex-col gap-6">
            <span className="inline-flex w-fit px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
              {t("eyebrow")}
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-onyx-text">
              {t("title")}
            </h2>

            <p className="text-base lg:text-lg text-onyx-muted leading-relaxed max-w-xl">
              {t("description")}
            </p>

            <ul className="grid sm:grid-cols-2 gap-3 mt-1">
              {features.map((key) => (
                <li
                  key={key}
                  className="flex items-start gap-3 p-3.5 rounded-xl border border-onyx-border bg-onyx-surface/80"
                >
                  <Icon
                    icon={ICON_CIRCLE_CHECK}
                    className="w-4 h-4 text-onyx-icon mt-1 shrink-0"
                  />
                  <span className="text-sm leading-relaxed text-onyx-text/90">
                    {t(`features.${key}`)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-4 pt-6 mt-2 border-t border-onyx-border">
              {stats.map((key) => (
                <div
                  key={key}
                  className="flex flex-col rounded-2xl border border-onyx-border/80 bg-onyx-surface p-4"
                >
                  <p className="text-2xl sm:text-3xl font-bold tabular-nums text-onyx-text">
                    {t(`stats.${key}.value`)}
                  </p>
                  <p className="text-xs sm:text-sm text-onyx-muted mt-1">
                    {t(`stats.${key}.label`)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_10px_28px_var(--onyx-glow)] hover:opacity-95 hover:-translate-y-0.5 transition-all"
              >
                <span>{t("cta")}</span>
                <Icon
                  icon={arrowIcon}
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
