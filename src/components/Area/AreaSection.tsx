import { getTranslations } from "next-intl/server";
import {
  ICON_CALENDAR_CHECK,
  ICON_CIRCLE_CHECK,
  ICON_LOCATION_DOT,
  Icon,
} from "@/components/Icons";
import ScrollReveal from "@/components/ScrollReveal";

const cities = [
  { key: "phoenix", top: "50%", left: "50%", main: true },
  { key: "scottsdale", top: "32%", left: "68%" },
  { key: "peoria", top: "24%", left: "38%" },
  { key: "glendale", top: "42%", left: "28%" },
  { key: "tempe", top: "62%", left: "56%" },
  { key: "mesa", top: "48%", left: "76%" },
  { key: "chandler", top: "76%", left: "64%" },
  { key: "gilbert", top: "82%", left: "40%" },
] as const;

export default async function AreaSection() {
  const t = await getTranslations("area");

  return (
    <section className="relative py-20 lg:py-28 bg-onyx-bg overflow-hidden cv-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ===== Copy ===== */}
          <ScrollReveal className="flex flex-col gap-5">
            <span className="inline-flex w-fit px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
              {t("eyebrow")}
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-onyx-text">
              {t("title")}
            </h2>

            <p className="text-base lg:text-lg leading-relaxed text-onyx-muted">
              {t("description")}
            </p>

            <ul className="flex flex-col gap-3 mt-1">
              <li className="flex items-start gap-3 p-3.5 rounded-xl border border-onyx-border bg-onyx-surface/80">
                <Icon
                  icon={ICON_CIRCLE_CHECK}
                  className="w-5 h-5 text-onyx-icon mt-0.5 shrink-0"
                />
                <span className="text-sm sm:text-[15px] leading-relaxed text-onyx-text/90">
                  {t("features.noFees")}
                </span>
              </li>
              <li className="flex items-start gap-3 p-3.5 rounded-xl border border-onyx-border bg-onyx-surface/80">
                <Icon
                  icon={ICON_CALENDAR_CHECK}
                  className="w-5 h-5 text-onyx-icon mt-0.5 shrink-0"
                />
                <span className="text-sm sm:text-[15px] leading-relaxed text-onyx-text/90">
                  {t("features.availability")}
                </span>
              </li>
            </ul>

            {/* City chips */}
            <div className="flex flex-wrap gap-2 pt-3">
              {cities.map((c) => (
                <span
                  key={c.key}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${
                    "main" in c && c.main
                      ? "border-onyx-icon/45 bg-onyx-icon/15 text-onyx-icon font-semibold"
                      : "border-onyx-border bg-onyx-surface text-onyx-muted"
                  }`}
                >
                  <Icon
                    icon={ICON_LOCATION_DOT}
                    className="w-3 h-3 text-onyx-icon"
                  />
                  {t(`cities.${c.key}`)}
                </span>
              ))}
            </div>
          </ScrollReveal>

          {/* ===== Radar (LTR locked for coordinates) ===== */}
          <ScrollReveal
            dir="ltr"
            variant="scale"
            className="relative w-full aspect-square max-w-[480px] mx-auto select-none"
          >
            {/* Soft radial backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full opacity-20"
              style={{
                background:
                  "radial-gradient(circle, var(--onyx-icon) 0%, transparent 68%)",
              }}
            />

            {/* Concentric rings */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-onyx-border/80 bg-onyx-surface/35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[12.5%] rounded-full border border-onyx-border/60"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[25%] rounded-full border border-onyx-border/50"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[37.5%] rounded-full border border-onyx-border/40"
            />

            {/* Crosshairs */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-0 right-0 h-px bg-onyx-border/40 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-0 bottom-0 w-px bg-onyx-border/40 pointer-events-none"
            />

            {/* Radar Sweep */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full overflow-hidden pointer-events-none"
            >
              <div
                className="w-full h-full animate-radar-sweep origin-center"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, transparent 315deg, rgba(34, 211, 238, 0.26) 360deg)",
                }}
              />
            </div>

            {/* Pulse rings */}
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div
                className="w-28 h-28 rounded-full border border-onyx-icon/70 animate-radar-pulse"
                style={{ animationDelay: "0s" }}
              />
              <div
                className="absolute w-28 h-28 rounded-full border border-onyx-icon/70 animate-radar-pulse"
                style={{ animationDelay: "1.6s" }}
              />
            </div>

            {/* Cities */}
            {cities.map((c) => {
              const isMain = "main" in c && c.main;
              return (
                <div
                  key={c.key}
                  className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5"
                  style={{ top: c.top, left: c.left }}
                >
                  <span
                    className={`rounded-full transition-transform duration-200 group-hover:scale-125 ${
                      isMain
                        ? "w-3.5 h-3.5 bg-onyx-icon ring-4 ring-onyx-icon/30 shadow-[0_0_16px_rgba(34,211,238,0.85)]"
                        : "w-2.5 h-2.5 bg-onyx-text ring-2 ring-onyx-bg shadow-sm"
                    }`}
                  />
                  <span
                    className={`${
                      isMain
                        ? "text-xs sm:text-sm font-bold text-onyx-text px-2.5 py-0.5 rounded-full border border-onyx-icon/40 bg-onyx-surface/95 shadow-md"
                        : "text-[11px] sm:text-xs font-medium text-onyx-muted px-2 py-0.5 rounded-full border border-onyx-border/70 bg-onyx-surface/90"
                    } whitespace-nowrap`}
                  >
                    {t(`cities.${c.key}`)}
                  </span>
                </div>
              );
            })}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
