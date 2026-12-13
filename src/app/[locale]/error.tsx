"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "../../../i18n/navigation";
import {
  ICON_HOUSE,
  ICON_PHONE,
  ICON_ROTATE_RIGHT,
  ICON_TRIANGLE_EXCLAMATION,
  Icon,
} from "@/components/Icons";
import { SITE_CONFIG } from "@/data/site";

interface ErrorProps {
  error: unknown;
  retry: () => void;
}

export default function LocaleError({ error, retry }: ErrorProps) {
  const t = useTranslations("states.error");

  const digest =
    error instanceof Error && "digest" in error && typeof error.digest === "string"
      ? error.digest
      : null;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative min-h-[calc(100vh-4rem)] pt-28 pb-24 bg-onyx-bg bg-onyx-grid overflow-hidden flex items-center justify-center">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[420px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(244, 63, 94, 0.55) 0%, var(--onyx-icon) 55%, transparent 75%)",
        }}
      />

      <div className="relative max-w-2xl mx-auto px-4 w-full">
        <section className="onyx-card rounded-3xl p-8 sm:p-12 text-center flex flex-col items-center gap-6">
          {/* Status Icon */}
          <div className="relative flex items-center justify-center w-18 h-18 rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-400 shadow-lg">
            <Icon icon={ICON_TRIANGLE_EXCLAMATION} className="w-8 h-8" />
          </div>

          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase border border-rose-500/30 bg-rose-500/10 text-rose-400">
              {t("badge")}
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-onyx-text">
              {t("title")}
            </h1>

            <p className="text-base text-onyx-muted leading-relaxed max-w-lg mx-auto">
              {t("description")}
            </p>
          </div>

          {digest && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-onyx-border bg-onyx-bg/80 text-xs text-onyx-muted font-mono">
              <span>{t("reference")}:</span>
              <span className="text-onyx-text font-semibold">{digest}</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 w-full">
            <button
              type="button"
              onClick={() => retry()}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_10px_25px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Icon icon={ICON_ROTATE_RIGHT} className="w-4 h-4" />
              <span>{t("retry")}</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:border-onyx-icon/50 hover:bg-onyx-elevated transition-all"
            >
              <Icon icon={ICON_HOUSE} className="w-4 h-4 text-onyx-icon" />
              <span>{t("goHome")}</span>
            </Link>
          </div>

          {/* Direct Support */}
          <div className="pt-6 mt-2 border-t border-onyx-border w-full flex flex-col sm:flex-row items-center justify-center gap-2 text-sm text-onyx-muted">
            <span>{t("needHelp")}</span>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 font-semibold text-onyx-icon hover:underline"
            >
              <Icon icon={ICON_PHONE} className="w-3.5 h-3.5" />
              <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
