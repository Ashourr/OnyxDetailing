import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import { ICON_ARROW_LEFT, ICON_ARROW_RIGHT, Icon } from "@/components/Icons";
import ScrollReveal from "@/components/ScrollReveal";
import { HOME_GALLERY_ITEMS } from "@/data/site";
import BeforeAfterCompare from "./BeforeAfterCompare";

export default async function ResultsSection() {
  const [t, locale] = await Promise.all([
    getTranslations("results"),
    getLocale(),
  ]);
  const arrowIcon = locale === "ar" ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  return (
    <section className="relative py-20 lg:py-28 bg-onyx-bg cv-auto">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <ScrollReveal className="max-w-2xl mx-auto text-center mb-12 lg:mb-16 flex flex-col items-center gap-4">
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
            {t("eyebrow")}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-onyx-text">
            {t("title")}
          </h2>
          <p className="text-base lg:text-lg leading-relaxed text-onyx-muted">
            {t("description")}
          </p>
        </ScrollReveal>

        {/* Grid */}
        <ScrollReveal
          delayMs={60}
          className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9"
        >
          {HOME_GALLERY_ITEMS.map((item) => {
            const carName = t(`${item.key}.car`);
            const serviceName = t(`${item.key}.service`);

            return (
              <article
                key={item.key}
                className="onyx-card flex flex-col gap-4 rounded-3xl p-3.5 sm:p-4 hover:border-onyx-icon/45 transition-colors"
              >
                <BeforeAfterCompare
                  before={item.before}
                  after={item.after}
                  beforeLabel={t("before")}
                  afterLabel={t("after")}
                  carName={carName}
                />

                <div className="px-2 pb-1">
                  <h3 className="text-lg font-bold text-onyx-text">
                    {carName}
                  </h3>
                  <p className="text-sm text-onyx-muted mt-0.5">
                    {serviceName}
                  </p>
                </div>
              </article>
            );
          })}
        </ScrollReveal>

        {/* Gallery CTA */}
        <ScrollReveal className="flex justify-center mt-12 lg:mt-14">
          <Link
            href="/gallery"
            className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-surface text-onyx-text hover:border-onyx-icon/60 hover:bg-onyx-elevated transition-all"
          >
            <span>{t("galleryCta")}</span>
            <Icon
              icon={arrowIcon}
              className="w-3.5 h-3.5 text-onyx-icon transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
