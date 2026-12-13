"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ICON_PLUS, Icon } from "@/components/Icons";
import ScrollReveal from "@/components/ScrollReveal";

const faqs = ["time", "water", "rain", "ceramic", "payment"] as const;

export default function FAQSection() {
  const t = useTranslations("faq");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <section className="relative py-20 lg:py-28 bg-onyx-bg cv-auto">
      <div className="max-w-3xl mx-auto px-4">
        {/* Header */}
        <ScrollReveal className="text-center mb-12 lg:mb-14 flex flex-col items-center gap-4">
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
            {t("eyebrow")}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-onyx-text">
            {t("title")}
          </h2>
        </ScrollReveal>

        {/* FAQ Items */}
        <ScrollReveal delayMs={60} className="flex flex-col gap-3.5">
          {faqs.map((key, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={key}
                className={`rounded-2xl border bg-onyx-surface overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? "border-onyx-icon/50 shadow-[0_12px_30px_-14px_var(--onyx-glow)]"
                    : "border-onyx-border hover:border-onyx-icon/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-start cursor-pointer hover:bg-onyx-phone/40 transition-colors"
                >
                  <span className="text-base sm:text-lg font-semibold text-onyx-text leading-snug">
                    {t(`${key}.question`)}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "border-onyx-icon bg-onyx-icon/15 text-onyx-icon rotate-45"
                        : "border-onyx-border bg-onyx-phone text-onyx-muted"
                    }`}
                  >
                    <Icon icon={ICON_PLUS} className="w-3.5 h-3.5" />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 text-[15px] leading-relaxed text-onyx-muted">
                      {t(`${key}.answer`)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
