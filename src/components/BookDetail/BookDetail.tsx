import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import { ICON_ARROW_LEFT, ICON_ARROW_RIGHT, Icon } from "@/components/Icons";
import ScrollReveal from "@/components/ScrollReveal";

export default async function BookDetail() {
  const [t, locale] = await Promise.all([
    getTranslations("pricing"),
    getLocale(),
  ]);
  const arrowIcon = locale === "ar" ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  return (
    <section className="pb-20 lg:pb-28 cv-auto">
      <div className="max-w-5xl mx-auto px-4">
        <ScrollReveal className="relative onyx-card rounded-3xl p-8 sm:p-12 lg:p-14 text-center overflow-hidden flex flex-col items-center gap-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[420px] h-[200px] rounded-full opacity-20"
            style={{
              background:
                "radial-gradient(circle, var(--onyx-icon) 0%, transparent 70%)",
            }}
          />

          <h2 className="relative text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-onyx-text">
            {t("cta.title")}
          </h2>
          <p className="relative text-base sm:text-lg text-onyx-muted max-w-2xl leading-relaxed">
            {t("cta.description")}
          </p>
          <Link
            href="/contact"
            className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_10px_28px_var(--onyx-glow)] hover:opacity-95 hover:-translate-y-0.5 transition-all mt-2"
          >
            <span>{t("cta.button")}</span>
            <Icon
              icon={arrowIcon}
              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
