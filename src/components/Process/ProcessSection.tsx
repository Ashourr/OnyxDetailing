import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import { ICON_ARROW_LEFT, ICON_ARROW_RIGHT, Icon } from "@/components/Icons";
import ScrollReveal from "@/components/ScrollReveal";

const steps = ["01", "02", "03", "04"] as const;

export default async function ProcessSection() {
  const [t, locale] = await Promise.all([
    getTranslations("process"),
    getLocale(),
  ]);
  const arrowIcon = locale === "ar" ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  return (
    <section className="relative py-20 lg:py-28 bg-onyx-bg cv-auto">
      <div className="max-w-7xl mx-auto px-4">
        {/* ===== Head Row ===== */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-16">
          <div className="space-y-4">
            <span className="inline-flex w-fit px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
              {t("eyebrow")}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-onyx-text">
              {t("title")}
            </h2>
          </div>

          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_10px_28px_var(--onyx-glow)] hover:opacity-95 hover:-translate-y-0.5 transition-all shrink-0 w-fit"
          >
            <span>{t("cta")}</span>
            <Icon
              icon={arrowIcon}
              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            />
          </Link>
        </ScrollReveal>

        {/* ===== Steps Grid ===== */}
        <div className="relative">
          {/* Connecting timeline line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 inset-x-12 h-px bg-gradient-to-r from-transparent via-onyx-icon/35 to-transparent"
          />

          <ScrollReveal
            delayMs={80}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
          >
            {steps.map((num) => (
              <div
                key={num}
                className="group relative onyx-card flex flex-col gap-4 p-6 rounded-2xl hover:border-onyx-icon/50 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-onyx-icon/35 bg-onyx-icon/10 text-sm font-bold tabular-nums text-onyx-icon group-hover:bg-onyx-primary group-hover:text-onyx-primary-text transition-colors">
                  {num}
                </span>

                <h3 className="text-lg font-bold text-onyx-text">
                  {t(`steps.${num}.title`)}
                </h3>
                <p className="text-sm leading-relaxed text-onyx-muted">
                  {t(`steps.${num}.description`)}
                </p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
