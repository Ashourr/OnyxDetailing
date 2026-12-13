import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import { ICON_ARROW_LEFT, ICON_ARROW_RIGHT, Icon } from "@/components/Icons";
import ScrollReveal from "@/components/ScrollReveal";
import { SERVICES_LIST } from "@/data/site";

export default async function ServicesSection() {
  const [t, locale] = await Promise.all([
    getTranslations("services"),
    getLocale(),
  ]);
  const isRtl = locale === "ar";
  const arrowIcon = isRtl ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  return (
    <section className="relative py-20 lg:py-28 bg-onyx-bg cv-auto">
      <div className="max-w-7xl mx-auto px-4">
        {/* ===== Header ===== */}
        <ScrollReveal className="grid lg:grid-cols-2 gap-6 lg:gap-12 mb-12 lg:mb-16 items-end">
          <div className="space-y-4">
            <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
              {t("eyebrow")}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-onyx-text">
              {t("title")}
            </h2>
          </div>
          <p className="text-base lg:text-lg text-onyx-muted leading-relaxed max-w-xl">
            {t("description")}
          </p>
        </ScrollReveal>

        {/* ===== Grid ===== */}
        <ScrollReveal
          delayMs={60}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES_LIST.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group onyx-card relative flex flex-col rounded-2xl overflow-hidden hover:border-onyx-icon/50 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                <Image
                  src={s.image}
                  alt={t(`${s.key}.title`)}
                  fill
                  sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 46vw, 390px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                />
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-5 sm:p-6 gap-3">
                <h3 className="text-xl font-bold text-onyx-text group-hover:text-onyx-icon transition-colors">
                  {t(`${s.key}.title`)}
                </h3>
                <p className="text-sm text-onyx-muted leading-relaxed flex-1">
                  {t(`${s.key}.description`)}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 mt-1 border-t border-onyx-border/80">
                  <div className="inline-flex items-baseline gap-1 text-onyx-icon text-sm font-semibold tabular-nums">
                    <span className="text-xs text-onyx-muted font-medium">
                      {isRtl ? "تبدأ من" : "From"}
                    </span>
                    <span className="text-base font-bold">${s.price}</span>
                  </div>
                  <span className="w-8 h-8 rounded-full border border-onyx-border bg-onyx-phone flex items-center justify-center text-onyx-muted group-hover:border-onyx-icon/50 group-hover:bg-onyx-icon/10 group-hover:text-onyx-icon transition-all">
                    <Icon
                      icon={arrowIcon}
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                    />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
