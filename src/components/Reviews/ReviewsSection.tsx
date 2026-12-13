"use client";

import dynamic from "next/dynamic";
import Image, { type StaticImageData } from "next/image";
import { useState, useSyncExternalStore } from "react";
import { useTranslations, useLocale } from "next-intl";
import {
  FiveStars,
  ICON_PLUS,
  ICON_QUOTE_RIGHT,
  ICON_TRASH,
  Icon,
} from "@/components/Icons";
import ScrollReveal from "@/components/ScrollReveal";
import type { UserTestimonial } from "./AddReviews";

import avatar1 from "../../../public/images/avatars_1.webp";
import avatar2 from "../../../public/images/avatars_2.webp";
import avatar3 from "../../../public/images/avatars_3.webp";
import avatar4 from "../../../public/images/avatars_4.webp";

const AddTestimonialModal = dynamic(() => import("./AddReviews"), {
  ssr: false,
});

type TestimonialKey =
  | "marcus"
  | "alyssa"
  | "dev"
  | "sarah"
  | "james"
  | "nina"
  | "robert"
  | "priya";

interface StaticTestimonial {
  key: TestimonialKey;
  avatar: StaticImageData;
}

const row1: readonly StaticTestimonial[] = [
  { key: "marcus", avatar: avatar1 },
  { key: "alyssa", avatar: avatar2 },
  { key: "dev", avatar: avatar3 },
  { key: "sarah", avatar: avatar4 },
] as const;

const row2: readonly StaticTestimonial[] = [
  { key: "james", avatar: avatar1 },
  { key: "nina", avatar: avatar2 },
  { key: "robert", avatar: avatar3 },
  { key: "priya", avatar: avatar4 },
] as const;

const STORAGE_KEY = "onyx_user_testimonials";
const EMPTY_TESTIMONIALS: UserTestimonial[] = [];
const testimonialListeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedParsed: UserTestimonial[] = EMPTY_TESTIMONIALS;

function subscribeTestimonials(callback: () => void) {
  testimonialListeners.add(callback);
  return () => {
    testimonialListeners.delete(callback);
  };
}

function getTestimonialsSnapshot(): UserTestimonial[] {
  if (typeof window === "undefined") return EMPTY_TESTIMONIALS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as UserTestimonial[]) : EMPTY_TESTIMONIALS;
    return cachedParsed;
  } catch {
    return EMPTY_TESTIMONIALS;
  }
}

function saveTestimonials(next: UserTestimonial[]) {
  try {
    const serialized = JSON.stringify(next);
    localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedParsed = next;
  } catch {
    cachedParsed = next;
  }
  testimonialListeners.forEach((cb) => cb());
}

// ====== Static Card ======
function StaticTestimonialCard({
  t,
  data,
  isRtl,
  decorative,
}: {
  t: ReturnType<typeof useTranslations<"testimonials">>;
  data: StaticTestimonial;
  isRtl: boolean;
  decorative?: boolean;
}) {
  return (
    <article
      dir={isRtl ? "rtl" : "ltr"}
      aria-hidden={decorative || undefined}
      className="onyx-card shrink-0 w-[320px] sm:w-[390px] p-6 rounded-2xl flex flex-col gap-4 hover:border-onyx-icon/40 transition-colors"
    >
      <div className="flex items-center justify-between text-onyx-icon">
        <FiveStars className="w-[82px] h-3.5" />
        <Icon icon={ICON_QUOTE_RIGHT} className="w-4 h-4 opacity-25" />
      </div>

      <p className="text-[15px] leading-relaxed text-onyx-text/90 flex-1">
        {t(`${data.key}.text`)}
      </p>

      <div className="flex items-center gap-3 pt-3 border-t border-onyx-border/80">
        <Image
          src={data.avatar}
          alt={decorative ? "" : t(`${data.key}.name`)}
          width={40}
          height={40}
          sizes="40px"
          className="w-10 h-10 rounded-full object-cover shrink-0 border border-onyx-border"
        />
        <div className="flex flex-col">
          <p className="text-sm font-semibold text-onyx-text">
            {t(`${data.key}.name`)}
          </p>
          <p className="text-xs text-onyx-muted">{t(`${data.key}.car`)}</p>
        </div>
      </div>
    </article>
  );
}

// ====== User Card ======
function UserTestimonialCard({
  data,
  decorative,
}: {
  data: UserTestimonial;
  decorative?: boolean;
}) {
  return (
    <article
      aria-hidden={decorative || undefined}
      className="onyx-card shrink-0 w-[320px] sm:w-[390px] p-6 rounded-2xl flex flex-col gap-4 hover:border-onyx-icon/40 transition-colors"
    >
      <div className="flex items-center justify-between text-onyx-icon">
        <FiveStars count={data.stars} className="w-[82px] h-3.5" />
        <Icon icon={ICON_QUOTE_RIGHT} className="w-4 h-4 opacity-25" />
      </div>

      <p className="text-[15px] leading-relaxed text-onyx-text/90 flex-1">
        {data.text}
      </p>

      <div className="flex items-center gap-3 pt-3 border-t border-onyx-border/80">
        {data.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={data.avatar}
            alt={decorative ? "" : data.name}
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover shrink-0 border border-onyx-border"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-onyx-icon/15 text-onyx-icon flex items-center justify-center text-sm font-semibold shrink-0">
            {data.name.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="flex flex-col">
          <p className="text-sm font-semibold text-onyx-text">{data.name}</p>
          <p className="text-xs text-onyx-muted">Verified customer</p>
        </div>
      </div>
    </article>
  );
}

// ====== Marquee Row ======
function MarqueeRow({
  children,
  reverse = false,
}: {
  children: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <ScrollReveal
      dir="ltr"
      className="relative w-full overflow-hidden [contain:layout_style]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10"
        style={{
          background: "linear-gradient(to right, var(--onyx-bg), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10"
        style={{
          background: "linear-gradient(to left, var(--onyx-bg), transparent)",
        }}
      />

      <div
        className={`flex gap-5 w-max py-1 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {children}
      </div>
    </ScrollReveal>
  );
}

// ====== Section ======
export default function TestimonialsSection() {
  const t = useTranslations("testimonials");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const userTestimonials = useSyncExternalStore(
    subscribeTestimonials,
    getTestimonialsSnapshot,
    () => EMPTY_TESTIMONIALS,
  );
  const [modalOpen, setModalOpen] = useState(false);

  const handleAdd = (data: Omit<UserTestimonial, "id">) => {
    const newItem: UserTestimonial = {
      ...data,
      id: Date.now().toString(),
    };
    saveTestimonials([newItem, ...userTestimonials]);
  };

  const handleDelete = (id: string) => {
    saveTestimonials(userTestimonials.filter((x) => x.id !== id));
  };

  const allRow1 = [
    ...userTestimonials.map((u) => ({ type: "user" as const, data: u })),
    ...row1.map((s) => ({ type: "static" as const, data: s })),
  ];
  const allRow2 = row2.map((s) => ({ type: "static" as const, data: s }));

  const repeatedRow1 = [...allRow1, ...allRow1];
  const repeatedRow2 = [...allRow2, ...allRow2];

  return (
    <section className="relative py-20 lg:py-28 bg-onyx-bg overflow-hidden cv-auto">
      <ScrollReveal className="max-w-7xl mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-16 flex flex-col items-center gap-4">
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
            {t("eyebrow")}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-onyx-text">
            {t("title")}
          </h2>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Icon icon={ICON_PLUS} className="w-3.5 h-3.5" />
            <span>{isRtl ? "أضف رأيك" : "Add your review"}</span>
          </button>
        </div>
      </ScrollReveal>

      <div className="flex flex-col gap-5">
        <MarqueeRow reverse={false}>
          {repeatedRow1.map((item, i) =>
            item.type === "user" ? (
              <UserTestimonialCard
                key={`u-${item.data.id}-${i}`}
                data={item.data}
                decorative={i >= allRow1.length}
              />
            ) : (
              <StaticTestimonialCard
                key={`s-${item.data.key}-${i}`}
                t={t}
                data={item.data}
                isRtl={isRtl}
                decorative={i >= allRow1.length}
              />
            ),
          )}
        </MarqueeRow>

        <MarqueeRow reverse={true}>
          {repeatedRow2.map((item, i) => (
            <StaticTestimonialCard
              key={`s2-${item.data.key}-${i}`}
              t={t}
              data={item.data}
              isRtl={isRtl}
              decorative={i >= allRow2.length}
            />
          ))}
        </MarqueeRow>
      </div>

      {userTestimonials.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 mt-12">
          <h3 className="text-lg font-semibold text-onyx-text mb-4">
            {isRtl ? "آراؤك" : "Your reviews"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {userTestimonials.map((u) => (
              <div
                key={u.id}
                className="relative p-4 rounded-2xl border border-onyx-border bg-onyx-surface"
              >
                <button
                  type="button"
                  onClick={() => handleDelete(u.id)}
                  className="absolute top-3 end-3 p-1.5 rounded-full text-red-500/70 hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                  aria-label="Delete"
                >
                  <Icon icon={ICON_TRASH} className="w-3.5 h-3.5" />
                </button>
                <div className="text-onyx-icon mb-2">
                  <FiveStars count={u.stars} className="w-[70px] h-3" />
                </div>
                <p className="text-sm text-onyx-text/90 mb-3">{u.text}</p>
                <div className="flex items-center gap-2">
                  {u.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={u.avatar}
                      alt={u.name}
                      width={32}
                      height={32}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-onyx-icon/15 text-onyx-icon flex items-center justify-center text-xs font-semibold">
                      {u.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="text-sm font-medium text-onyx-text">
                    {u.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {modalOpen && (
        <AddTestimonialModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSubmit={handleAdd}
          isRtl={isRtl}
        />
      )}
    </section>
  );
}
