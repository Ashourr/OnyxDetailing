import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import {
  ICON_ARROW_LEFT,
  ICON_ARROW_RIGHT,
  ICON_CLOCK,
  Icon,
} from "@/components/Icons";
import { SERVICES_LIST } from "@/data/site";
import PageHeader from "../PageHeader/PageHeader";
import BookDetail from "../BookDetail/BookDetail";

export default async function ServicesPage() {
  const [t, locale] = await Promise.all([
    getTranslations("servicesPage"),
    getLocale(),
  ]);
  const arrowIcon = locale === "ar" ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  return (
    <main className="bg-onyx-bg">
      <PageHeader
        eyebrow={t("header.eyebrow")}
        title={t("header.title")}
        description={t("header.description")}
      />

      {/* ===== Services Grid ===== */}
      <section className="pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_LIST.map((s, idx) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group onyx-card flex flex-col rounded-2xl overflow-hidden hover:border-onyx-icon/50 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                  <Image
                    src={s.image}
                    alt={t(`items.${s.key}.title`)}
                    fill
                    sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 46vw, 390px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : undefined}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#080A0D]/80 border border-white/15 text-xs font-medium text-white">
                    <Icon icon={ICON_CLOCK} className="w-3 h-3 text-cyan-300" />
                    {t(`items.${s.key}.duration`)}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-col flex-1 p-5 sm:p-6 gap-3">
                  <h2 className="text-xl font-bold text-onyx-text group-hover:text-onyx-icon transition-colors">
                    {t(`items.${s.key}.title`)}
                  </h2>

                  <p className="text-sm text-onyx-muted leading-relaxed flex-1">
                    {t(`items.${s.key}.description`)}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between gap-3 pt-4 mt-1 border-t border-onyx-border/80">
                    <span className="text-sm font-semibold text-onyx-icon tabular-nums">
                      <span className="text-xs text-onyx-muted font-medium">
                        {t("fromLabel")}{" "}
                      </span>
                      <span className="text-base font-bold">${s.price}</span>
                    </span>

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
          </div>
        </div>
      </section>

      <BookDetail />
    </main>
  );
}
