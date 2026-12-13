"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "../../../i18n/navigation";
import {
  ICON_CAR_SIDE,
  ICON_CHECK,
  ICON_PLUS,
  ICON_TRUCK_PICKUP,
  Icon,
} from "@/components/Icons";
import ScrollReveal from "@/components/ScrollReveal";
import { PRICING_PACKAGES } from "@/data/site";
import PageHeader from "../PageHeader/PageHeader";

type VehicleType = "sedan" | "suv";

const addonKeys = [
  "petHair",
  "headlight",
  "engineBay",
  "odor",
  "ozone",
  "wheelCeramic",
] as const;

export default function PricingPage() {
  const t = useTranslations("pricing");
  const [vehicle, setVehicle] = useState<VehicleType>("sedan");

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      >
        <div className="inline-flex p-1.5 rounded-2xl border border-onyx-border bg-onyx-surface shadow-sm">
          <button
            type="button"
            onClick={() => setVehicle("sedan")}
            aria-pressed={vehicle === "sedan"}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              vehicle === "sedan"
                ? "bg-onyx-primary text-onyx-primary-text shadow-md"
                : "text-onyx-muted hover:text-onyx-text"
            }`}
          >
            <Icon icon={ICON_CAR_SIDE} className="w-3.5 h-3.5" />
            <span>{t("toggle.sedan")}</span>
          </button>
          <button
            type="button"
            onClick={() => setVehicle("suv")}
            aria-pressed={vehicle === "suv"}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              vehicle === "suv"
                ? "bg-onyx-primary text-onyx-primary-text shadow-md"
                : "text-onyx-muted hover:text-onyx-text"
            }`}
          >
            <Icon icon={ICON_TRUCK_PICKUP} className="w-3.5 h-3.5" />
            <span>{t("toggle.suv")}</span>
          </button>
        </div>
      </PageHeader>

      {/* ===== Packages ===== */}
      <section className="pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_PACKAGES.map((pkg) => {
              const price = pkg.prices[vehicle];
              const features = t.raw(`${pkg.key}.features`) as string[];

              return (
                <div
                  key={pkg.key}
                  className={`relative flex flex-col p-6 sm:p-7 rounded-3xl overflow-hidden transition-all duration-300 ${
                    pkg.featured
                      ? "border-2 border-onyx-icon/60 bg-onyx-surface shadow-[0_18px_50px_-16px_var(--onyx-glow)] md:-translate-y-2"
                      : "onyx-card hover:border-onyx-icon/40"
                  }`}
                >
                  {pkg.featured && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-onyx-icon to-transparent"
                    />
                  )}

                  <div className="flex items-start justify-between gap-3 mb-5">
                    <h2 className="text-xl font-bold text-onyx-text">
                      {t(`${pkg.key}.title`)}
                    </h2>
                    {pkg.featured && (
                      <span className="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-onyx-icon border border-onyx-icon/35 bg-onyx-icon/10">
                        {t("mostBooked")}
                      </span>
                    )}
                  </div>

                  <div className="mb-6 pb-6 border-b border-onyx-border/80">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums text-onyx-text">
                        ${price}
                      </span>
                      <span className="text-sm text-onyx-muted">
                        / {t(`${pkg.key}.priceUnit`)}
                      </span>
                    </div>
                  </div>

                  <ul className="flex flex-col gap-3.5 mb-8 flex-1">
                    {features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-onyx-icon/15 text-onyx-icon flex items-center justify-center mt-0.5 shrink-0">
                          <Icon icon={ICON_CHECK} className="w-3 h-3" />
                        </span>
                        <span className="text-[15px] leading-relaxed text-onyx-muted">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/contact?service=${pkg.bookingService}`}
                    className={`inline-flex items-center justify-center w-full px-5 py-3.5 rounded-xl text-sm font-semibold transition-all ${
                      pkg.featured
                        ? "bg-onyx-primary text-onyx-primary-text shadow-[0_10px_25px_var(--onyx-glow)] hover:opacity-95"
                        : "border border-onyx-border bg-onyx-phone text-onyx-text hover:border-onyx-icon/50 hover:bg-onyx-elevated"
                    }`}
                  >
                    {t(`${pkg.key}.cta`)}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Add-ons ===== */}
      <section className="pb-20 lg:pb-28 cv-auto">
        <ScrollReveal className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 flex flex-col items-center gap-3">
            <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
              {t("addons.eyebrow")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-onyx-text">
              {t("addons.title")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {addonKeys.map((key) => (
              <div
                key={key}
                className="onyx-card flex items-center justify-between gap-4 px-5 py-4 rounded-2xl hover:border-onyx-icon/45 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-onyx-icon/10 border border-onyx-icon/25 flex items-center justify-center text-onyx-icon shrink-0">
                    <Icon icon={ICON_PLUS} className="w-3 h-3" />
                  </span>
                  <span className="text-[15px] font-medium text-onyx-text/90">
                    {t(`addons.items.${key}.label`)}
                  </span>
                </div>
                <span className="text-base font-bold tabular-nums text-onyx-icon shrink-0">
                  {t(`addons.items.${key}.price`)}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
