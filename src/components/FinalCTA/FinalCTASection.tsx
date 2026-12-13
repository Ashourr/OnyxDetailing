import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import {
  ICON_ARROW_LEFT,
  ICON_ARROW_RIGHT,
  ICON_PHONE,
  Icon,
} from "@/components/Icons";
import ScrollReveal from "@/components/ScrollReveal";
import { SITE_CONFIG } from "@/data/site";

export default async function FinalCTASection() {
  const [t, locale] = await Promise.all([
    getTranslations("finalCta"),
    getLocale(),
  ]);
  const arrowIcon = locale === "ar" ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  return (
    <section className="py-12 lg:py-20 bg-onyx-bg cv-auto">
      <div className="max-w-7xl mx-auto px-4">
        <ScrollReveal>
          <div
            className="relative rounded-[2rem] overflow-hidden px-6 py-16 sm:px-12 lg:py-24 text-center shadow-2xl"
            style={{
              background:
                "linear-gradient(135deg, #22d3ee 0%, #06b6d4 52%, #0891b2 100%)",
            }}
          >
            {/* Decorative light sheen (pure radial gradient) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -end-24 w-80 h-80 rounded-full opacity-40"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -start-24 w-72 h-72 rounded-full opacity-40"
              style={{
                background:
                  "radial-gradient(circle, rgba(4,35,42,0.5) 0%, transparent 70%)",
              }}
            />

            <div className="relative max-w-3xl mx-auto flex flex-col items-center gap-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.12] tracking-tight text-[#061A20]">
                {t("title")}
              </h2>

              <p className="text-base sm:text-lg leading-relaxed text-[#061A20]/80 max-w-2xl font-medium">
                {t("description")}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mt-2">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold bg-[#080A0D] text-[#F2F5F7] shadow-[0_12px_30px_rgba(4,22,28,0.32)] hover:opacity-95 hover:-translate-y-0.5 active:scale-[0.98] transition-all"
                >
                  <span>{t("bookLabel")}</span>
                  <Icon
                    icon={arrowIcon}
                    className="w-3.5 h-3.5 text-cyan-400 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  />
                </Link>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold border border-[#061A20]/25 bg-white/30 text-[#061A20] hover:bg-white/45 transition-all"
                >
                  <Icon icon={ICON_PHONE} className="w-4 h-4" />
                  <span dir="ltr">{t("phoneLabel")}</span>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
