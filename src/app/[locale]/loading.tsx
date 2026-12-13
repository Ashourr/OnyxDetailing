"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import logo from "../../../public/images/logo.webp";

export default function Loading() {
  const t = useTranslations("states.loading");

  return (
    <main
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="relative min-h-[calc(100vh-4rem)] pt-24 pb-20 bg-onyx-bg overflow-hidden flex flex-col justify-center"
    >
      {/* Top animated progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-16 inset-x-0 h-[2px] z-40 overflow-hidden bg-onyx-border/40"
      >
        <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-onyx-icon to-transparent animate-onyx-loading-bar" />
      </div>

      {/* Ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, var(--onyx-icon) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 w-full">
        {/* Centered brand loader */}
        <div className="flex flex-col items-center text-center gap-5 mb-14">
          <div className="relative flex items-center justify-center w-20 h-20">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-onyx-border"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-transparent border-t-onyx-icon border-r-onyx-icon/50 animate-onyx-orbit"
            />
            <Image
              src={logo}
              alt="Onyx Detailing"
              width={48}
              height={48}
              sizes="48px"
              loading="eager"
              className="w-12 h-12 rounded-xl object-cover border border-onyx-border shadow-lg"
            />
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-widest uppercase text-onyx-icon">
              {t("badge")}
            </p>
            <h1 className="text-xl sm:text-2xl font-semibold text-onyx-text">
              {t("title")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-sm mx-auto">
              {t("subtitle")}
            </p>
          </div>
        </div>

        {/* Subtle content skeleton preview */}
        <div
          aria-hidden="true"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto opacity-75"
        >
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-onyx-border bg-onyx-surface p-4 flex flex-col gap-4"
            >
              <div className="w-full aspect-[16/9] rounded-xl onyx-skeleton" />
              <div className="space-y-2.5 px-1">
                <div className="h-5 w-2/3 rounded-lg onyx-skeleton" />
                <div className="h-3.5 w-full rounded-md onyx-skeleton" />
                <div className="h-3.5 w-4/5 rounded-md onyx-skeleton" />
              </div>
              <div className="pt-3 mt-auto border-t border-onyx-border/60 flex items-center justify-between">
                <div className="h-4 w-20 rounded-md onyx-skeleton" />
                <div className="h-4 w-4 rounded-full onyx-skeleton" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
