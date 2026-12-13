"use client";

import { useState, useSyncExternalStore } from "react";
import { useTranslations, useLocale } from "next-intl";
import {
  ICON_ARROW_LEFT,
  ICON_ARROW_RIGHT,
  ICON_CALENDAR_DAYS,
  ICON_CHECK,
  ICON_CHEVRON_DOWN,
  ICON_CLOCK,
  ICON_COMMENT_DOTS,
  ICON_ENVELOPE,
  ICON_PHONE,
  Icon,
} from "@/components/Icons";
import ScrollReveal from "@/components/ScrollReveal";
import { SITE_CONFIG } from "@/data/site";

const sizes = ["sedan", "suv", "oversized"] as const;
const cities = ["phoenix", "scottsdale", "tempe", "mesa", "chandler"] as const;
const timeSlots = [
  "08:00 AM",
  "09:30 AM",
  "11:00 AM",
  "01:00 PM",
  "02:30 PM",
  "04:00 PM",
  "05:30 PM",
] as const;

const services = [
  "maintenance-wash",
  "exterior-detail",
  "interior-deep-clean",
  "full-detail",
  "ceramic-coating",
  "paint-correction",
  "not-sure",
] as const;

export type BookingServiceKey = (typeof services)[number];
export type VehicleSizeKey = (typeof sizes)[number];
export type CityKey = (typeof cities)[number];
export type TimeSlotKey = (typeof timeSlots)[number];

const BASE_PRICES: Record<BookingServiceKey, number | null> = {
  "maintenance-wash": 59,
  "exterior-detail": 89,
  "interior-deep-clean": 129,
  "full-detail": 189,
  "ceramic-coating": 699,
  "paint-correction": 349,
  "not-sure": null,
};

const SIZE_MULTIPLIER: Record<VehicleSizeKey, number> = {
  sedan: 1,
  suv: 1.2,
  oversized: 1.35,
};

type FormState = {
  name: string;
  phone: string;
  vehicle: string;
  service: BookingServiceKey;
  size: VehicleSizeKey;
  city: CityKey;
  date: string;
  time: TimeSlotKey;
};

interface BookingFormSectionProps {
  initialService?: string;
}

const inputClassName =
  "w-full rounded-xl border border-onyx-border bg-[#090d11]/90 px-4 py-3 text-[15px] text-onyx-text placeholder:text-onyx-muted/45 outline-none transition-all duration-200 focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20";

const selectClassName =
  "w-full appearance-none rounded-xl border border-onyx-border bg-[#090d11]/90 px-3.5 py-3 pe-9 text-sm font-medium text-onyx-text outline-none transition-all duration-200 focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 cursor-pointer";

function isValidBookingService(val?: string): val is BookingServiceKey {
  return Boolean(val && (services as readonly string[]).includes(val));
}

function getEstimatedPrice(
  service: BookingServiceKey,
  size: VehicleSizeKey,
): number | null {
  const base = BASE_PRICES[service];
  if (base === null) return null;
  return Math.round(base * SIZE_MULTIPLIER[size]);
}

const emptySubscribe = () => () => {};

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function BookingFormSection({
  initialService,
}: BookingFormSectionProps) {
  const t = useTranslations("booking");
  const locale = useLocale();
  const isAr = locale === "ar";
  const arrowIcon = isAr ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  const resolvedService: BookingServiceKey = isValidBookingService(
    initialService,
  )
    ? initialService
    : "full-detail";

  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    vehicle: "",
    service: resolvedService,
    size: "sedan",
    city: "phoenix",
    date: "",
    time: "11:00 AM",
  });
  const minDate = useSyncExternalStore(
    emptySubscribe,
    getTodayDateString,
    () => "",
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const estimatedPrice = getEstimatedPrice(form.service, form.size);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError(null);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await new Promise((r) => setTimeout(r, 700));
      setSubmitted(true);
    } catch {
      setError(t("errorMessage"));
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm({
      name: "",
      phone: "",
      vehicle: "",
      service: resolvedService,
      size: "sedan",
      city: "phoenix",
      date: "",
      time: "11:00 AM",
    });
    setSubmitted(false);
    setError(null);
  };

  return (
    <section className="relative py-16 lg:py-24 bg-onyx-bg cv-auto">
      <ScrollReveal className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-[1.35fr_0.95fr] gap-8 lg:gap-12 items-stretch">
          {/* ===== Form Card (Same height as sidebar) ===== */}
          <div className="onyx-card h-full rounded-3xl p-6 sm:p-8 lg:p-9 flex flex-col">
            {submitted ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-12">
                <div className="w-16 h-16 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/35 flex items-center justify-center text-onyx-icon shadow-lg">
                  <Icon icon={ICON_CHECK} className="w-7 h-7" />
                </div>

                <div className="space-y-2 max-w-md">
                  <h3 className="text-2xl font-bold text-onyx-text">
                    {t("successTitle")}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-onyx-muted">
                    {t("successMessage")}
                  </p>
                  {estimatedPrice !== null && (
                    <p className="text-sm font-semibold text-onyx-icon pt-1">
                      {isAr
                        ? `التكلفة التقديرية: $${estimatedPrice}`
                        : `Estimated total: $${estimatedPrice}`}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-3 inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:border-onyx-icon/50 hover:bg-onyx-elevated transition-all cursor-pointer"
                >
                  {t("bookAnother")}
                </button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="flex-1 flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-5">
                  {/* Row 1: Client Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <Field label={isAr ? "اسم العميل" : t("labels.name")}>
                      <input
                        type="text"
                        required
                        autoComplete="name"
                        placeholder={
                          isAr ? "مثال: خالد محمود" : t("placeholders.name")
                        }
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        className={inputClassName}
                      />
                    </Field>

                    <Field label={isAr ? "رقم الهاتف" : t("labels.phone")}>
                      <input
                        type="tel"
                        required
                        autoComplete="tel"
                        dir="ltr"
                        placeholder="(555) 000-0000"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className={`${inputClassName} ${isAr ? "text-right" : "text-left"}`}
                      />
                    </Field>
                  </div>

                  {/* Row 2: Vehicle Make & Model */}
                  <Field
                    label={isAr ? "نوع وموديل السيارة" : t("labels.vehicle")}
                  >
                    <input
                      type="text"
                      required
                      placeholder={
                        isAr
                          ? "مثال: مرسيدس E300 2023"
                          : t("placeholders.vehicle")
                      }
                      value={form.vehicle}
                      onChange={(e) => update("vehicle", e.target.value)}
                      className={inputClassName}
                    />
                  </Field>

                  {/* Row 3: Service, Size, City */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Field label={isAr ? "الخدمة" : t("labels.service")}>
                      <SelectWrapper>
                        <select
                          required
                          value={form.service}
                          onChange={(e) =>
                            update(
                              "service",
                              e.target.value as BookingServiceKey,
                            )
                          }
                          className={selectClassName}
                        >
                          {services.map((s) => (
                            <option
                              key={s}
                              value={s}
                              className="bg-onyx-surface text-onyx-text"
                            >
                              {t(`services.${s}`)}
                            </option>
                          ))}
                        </select>
                      </SelectWrapper>
                    </Field>

                    <Field label={isAr ? "الحجم" : t("labels.size")}>
                      <SelectWrapper>
                        <select
                          required
                          value={form.size}
                          onChange={(e) =>
                            update("size", e.target.value as VehicleSizeKey)
                          }
                          className={selectClassName}
                        >
                          {sizes.map((s) => (
                            <option
                              key={s}
                              value={s}
                              className="bg-onyx-surface text-onyx-text"
                            >
                              {t(`sizes.${s}`)}
                            </option>
                          ))}
                        </select>
                      </SelectWrapper>
                    </Field>

                    <Field label={isAr ? "المدينة" : "City"}>
                      <SelectWrapper>
                        <select
                          required
                          value={form.city}
                          onChange={(e) =>
                            update("city", e.target.value as CityKey)
                          }
                          className={selectClassName}
                        >
                          {cities.map((c) => (
                            <option
                              key={c}
                              value={c}
                              className="bg-onyx-surface text-onyx-text"
                            >
                              {c === "phoenix"
                                ? isAr
                                  ? "فينيكس"
                                  : "Phoenix"
                                : c === "scottsdale"
                                  ? isAr
                                    ? "سكوتسديل"
                                    : "Scottsdale"
                                  : c === "tempe"
                                    ? isAr
                                      ? "تيمبي"
                                      : "Tempe"
                                    : c === "mesa"
                                      ? isAr
                                        ? "ميسا"
                                        : "Mesa"
                                      : isAr
                                        ? "تشاندلر"
                                        : "Chandler"}
                            </option>
                          ))}
                        </select>
                      </SelectWrapper>
                    </Field>
                  </div>

                  {/* Row 4: Day (Date) & Hour (Time) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <Field label={isAr ? "اليوم" : "Preferred Day"}>
                      <div className="relative">
                        <input
                          type="date"
                          required
                          min={minDate || undefined}
                          value={form.date}
                          onChange={(e) => update("date", e.target.value)}
                          className={`${inputClassName} [color-scheme:dark] pe-10`}
                        />
                        <Icon
                          icon={ICON_CALENDAR_DAYS}
                          className="pointer-events-none w-3.5 h-3.5 text-onyx-muted absolute top-1/2 -translate-y-1/2 end-3.5"
                        />
                      </div>
                    </Field>

                    <Field label={isAr ? "الساعة" : "Preferred Time"}>
                      <SelectWrapper>
                        <select
                          required
                          dir="ltr"
                          value={form.time}
                          onChange={(e) =>
                            update("time", e.target.value as TimeSlotKey)
                          }
                          className={`${selectClassName} ${isAr ? "text-right" : "text-left"}`}
                        >
                          {timeSlots.map((slot) => (
                            <option
                              key={slot}
                              value={slot}
                              className="bg-onyx-surface text-onyx-text"
                            >
                              {slot}
                            </option>
                          ))}
                        </select>
                      </SelectWrapper>
                    </Field>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-400"
                    >
                      {error}
                    </p>
                  )}
                </div>

                {/* Bottom Bar: Price + Actions */}
                <div className="pt-4 border-t border-onyx-border/80 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_12px_28px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.99] transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span>{submitting ? t("submitting") : t("submit")}</span>
                      {!submitting && (
                        <Icon icon={arrowIcon} className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl text-sm font-medium border border-onyx-border bg-onyx-bg/70 text-onyx-muted hover:text-onyx-text hover:border-onyx-icon/40 transition-colors cursor-pointer"
                    >
                      {isAr ? "إلغاء" : "Reset"}
                    </button>
                  </div>

                  <div className="flex flex-col sm:items-end">
                    <span className="text-xs font-medium text-onyx-muted">
                      {isAr ? "التكلفة التقديرية" : "Estimated total"}
                    </span>
                    <span
                      dir="ltr"
                      className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-icon"
                    >
                      {estimatedPrice !== null
                        ? `$${estimatedPrice}`
                        : isAr
                          ? "حسب الفحص"
                          : "Custom quote"}
                    </span>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* ===== Info Sidebar ===== */}
          <aside className="h-full flex flex-col justify-between gap-5">
            <div className="onyx-card rounded-3xl p-6 sm:p-7 flex flex-col gap-5">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-onyx-icon mb-3">
                  {t("info.fasterByPhone")}
                </p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-3 text-xl font-bold text-onyx-text hover:text-onyx-icon transition-colors"
                >
                  <span className="w-11 h-11 rounded-xl bg-onyx-icon/10 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon shrink-0">
                    <Icon icon={ICON_PHONE} className="w-4 h-4" />
                  </span>
                  <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-onyx-border/80">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-3 text-[15px] text-onyx-muted hover:text-onyx-text transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-onyx-phone border border-onyx-border flex items-center justify-center text-onyx-icon shrink-0">
                    <Icon icon={ICON_ENVELOPE} className="w-4 h-4" />
                  </span>
                  <span className="break-all" dir="ltr">
                    {SITE_CONFIG.email}
                  </span>
                </a>
              </div>
            </div>

            <div className="onyx-card rounded-3xl p-6 sm:p-7 flex flex-col gap-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-onyx-icon">
                <Icon icon={ICON_CLOCK} className="w-3.5 h-3.5" />
                <span>{t("info.hoursLabel")}</span>
              </div>
              <ul className="flex flex-col gap-2 text-[15px] text-onyx-muted">
                <li>{t("info.hours.weekdays")}</li>
                <li>{t("info.hours.saturday")}</li>
                <li>{t("info.hours.sunday")}</li>
              </ul>
            </div>

            <div className="onyx-card rounded-3xl p-6 sm:p-7 flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-onyx-icon/10 border border-onyx-icon/25 flex items-center justify-center text-onyx-icon shrink-0">
                <Icon icon={ICON_COMMENT_DOTS} className="w-4 h-4" />
              </span>
              <p className="text-[15px] leading-relaxed text-onyx-muted">
                {t("info.texting")}
              </p>
            </div>
          </aside>
        </div>
      </ScrollReveal>
    </section>
  );
}

function SelectWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {children}
      <Icon
        icon={ICON_CHEVRON_DOWN}
        className="pointer-events-none w-3 h-3 text-onyx-muted absolute top-1/2 -translate-y-1/2 end-3.5"
      />
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-semibold tracking-wider text-onyx-muted">
        {label}
      </span>
      {children}
    </label>
  );
}
