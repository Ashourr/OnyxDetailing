import { getLocale, getTranslations } from "next-intl/server";
import {
  ICON_CERTIFICATE,
  ICON_DROPLET,
  ICON_SHIELD_HALVED,
  ICON_STAR,
  ICON_THUMBS_UP,
  ICON_TRUCK_FAST,
  Icon,
} from "@/components/Icons";

const items = [
  { key: "insured", icon: ICON_SHIELD_HALVED },
  { key: "rating", icon: ICON_STAR },
  { key: "comeToYou", icon: ICON_TRUCK_FAST },
  { key: "waterPower", icon: ICON_DROPLET },
  { key: "satisfaction", icon: ICON_THUMBS_UP },
  { key: "ceramic", icon: ICON_CERTIFICATE },
] as const;

export default async function TrustTicker() {
  const [t, locale] = await Promise.all([
    getTranslations("trustTicker"),
    getLocale(),
  ]);
  const isRtl = locale === "ar";
  const repeated = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden border-y border-onyx-border bg-onyx-surface/75 py-4 [contain:layout_style]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
        style={{
          background: "linear-gradient(to right, var(--onyx-bg), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
        style={{
          background: "linear-gradient(to left, var(--onyx-bg), transparent)",
        }}
      />
      <div className="flex w-max">
        <ul
          className={`flex items-center gap-12 ${
            isRtl ? "animate-ticker-rtl" : "animate-ticker"
          }`}
        >
          {repeated.map((item, i) => (
            <li
              key={`${item.key}-${i}`}
              aria-hidden={i >= items.length ? true : undefined}
              className="flex items-center gap-3 shrink-0"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-xl border border-onyx-border bg-onyx-bg text-onyx-icon shadow-sm">
                <Icon icon={item.icon} className="w-4 h-4" />
              </span>
              <span className="text-sm sm:text-[15px] font-medium text-onyx-text/85 whitespace-nowrap">
                {t(item.key)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
