import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import {
  FiveStars,
  ICON_ARROW_LEFT,
  ICON_ARROW_RIGHT,
  ICON_PHONE,
  ICON_SHIELD_HALVED,
  Icon,
} from "@/components/Icons";
import { SITE_CONFIG } from "@/data/site";

import heroImage from "../../../public/images/hero.webp";
import image1 from "../../../public/images/avatars_1.webp";
import image2 from "../../../public/images/avatars_2.webp";
import image3 from "../../../public/images/avatars_3.webp";
import image4 from "../../../public/images/avatars_4.webp";

const avatars = [image1, image2, image3, image4];

export default async function Hero() {
  const [t, locale] = await Promise.all([
    getTranslations("hero"),
    getLocale(),
  ]);
  const arrowIcon = locale === "ar" ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-onyx-bg">
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-onyx-grid opacity-55 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />

      {/* Top Ambient Glow (pure radial gradient — zero blur-3xl GPU overhead) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 start-1/3 w-[560px] h-[360px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, var(--onyx-icon) 0%, transparent 68%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-14 items-center">
          {/* ===== Hero Copy ===== */}
          <div className="flex flex-col gap-6">
            <span className="inline-flex items-center gap-2.5 w-fit px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
              <span className="w-2 h-2 rounded-full bg-onyx-icon shadow-[0_0_8px_var(--onyx-icon)]" />
              {t("eyebrow")}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.12] text-onyx-text">
              {t("title")}
            </h1>

            <p className="text-base sm:text-lg text-onyx-muted leading-relaxed max-w-xl">
              {t("description")}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mt-1">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_12px_30px_var(--onyx-glow)] hover:opacity-95 hover:-translate-y-0.5 active:scale-[0.98] transition-all"
              >
                <span>{t("bookLabel")}</span>
                <Icon
                  icon={arrowIcon}
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                />
              </Link>

              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-surface text-onyx-text hover:border-onyx-icon/50 hover:bg-onyx-elevated transition-all"
              >
                <Icon icon={ICON_PHONE} className="w-4 h-4 text-onyx-icon" />
                <span>{t("callLabel")}</span>
              </a>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-4 pt-5 mt-2 border-t border-onyx-border/70 max-w-md">
              <div className="flex -space-x-3 rtl:space-x-reverse">
                {avatars.map((src, i) => (
                  <Image
                    key={i}
                    src={src}
                    alt=""
                    width={40}
                    height={40}
                    sizes="40px"
                    className="w-10 h-10 rounded-full object-cover border-2 border-onyx-bg shadow-sm"
                  />
                ))}
              </div>

              <div className="flex flex-col gap-1">
                <div className="text-onyx-icon">
                  <FiveStars className="w-[88px] h-4" />
                </div>
                <p className="text-xs sm:text-sm font-medium text-onyx-muted">
                  {t("ratingLabel")}
                </p>
              </div>
            </div>
          </div>

          {/* ===== Hero Image with Studio Frame ===== */}
          <div className="relative w-full aspect-[4/3] lg:aspect-[5/4]">
            {/* Cyan ambient halo (pure radial gradient) */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-20 opacity-25"
              style={{
                background:
                  "radial-gradient(50% 50% at 50% 50%, var(--onyx-icon) 0%, transparent 70%)",
              }}
            />

            <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-onyx-border bg-black shadow-[0_24px_65px_-20px_rgba(0,0,0,0.65)]">
              <Image
                src={heroImage}
                alt={t("imageAlt")}
                fill
                sizes="(max-width: 1024px) calc(100vw - 2rem), 580px"
                className="object-cover"
                preload
                fetchPriority="high"
                quality={75}
              />

              {/* Subtle depth vignette */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, rgba(8,10,13,0.78) 0%, rgba(8,10,13,0.12) 45%, rgba(8,10,13,0) 100%)",
                }}
              />

              {/* Floating Studio Badge */}
              <div className="absolute bottom-4 inset-x-4 sm:bottom-5 sm:inset-x-5 flex items-center gap-3.5 rounded-2xl border border-white/15 bg-[#0B0E13]/85 sm:backdrop-blur-md px-4 py-3 text-white shadow-xl">
                <span className="w-10 h-10 rounded-xl bg-cyan-400/15 border border-cyan-400/35 flex items-center justify-center text-cyan-300 shrink-0">
                  <Icon icon={ICON_SHIELD_HALVED} className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {t("badgeTitle")}
                  </p>
                  <p className="text-xs text-slate-300 truncate">
                    {t("badgeSubtitle")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
