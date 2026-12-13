"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useLocale } from "next-intl";
import { ICON_ARROW_UP, ICON_MOBILE_SCREEN, Icon } from "@/components/Icons";
import { SITE_CONFIG } from "@/data/site";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

interface FloatingActionsProps {
  appHref?: string;
  showAppButton?: boolean;
}

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function subscribeStandalone(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(display-mode: standalone)");
  mq.addEventListener("change", callback);
  window.addEventListener("appinstalled", callback);
  return () => {
    mq.removeEventListener("change", callback);
    window.removeEventListener("appinstalled", callback);
  };
}

function getStandaloneSnapshot() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone ===
      true
  );
}

export default function FloatingActions({
  appHref = SITE_CONFIG.apkHref,
  showAppButton = true,
}: FloatingActionsProps) {
  const locale = useLocale();
  const isAr = locale === "ar";

  const isInstalledFromEnv = useSyncExternalStore(
    subscribeStandalone,
    getStandaloneSnapshot,
    () => false,
  );

  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installedManually, setInstalledManually] = useState(false);
  const [iosHint, setIosHint] = useState(false);

  const isInstalled = isInstalledFromEnv || installedManually;

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const scrollTop = window.scrollY;
        const nextVisible = scrollTop > 320;
        setVisible((prev) => (prev === nextVisible ? prev : nextVisible));

        if (!nextVisible && scrollTop === 0) {
          setProgress((prev) => (prev === 0 ? prev : 0));
          return;
        }

        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight <= 0) {
          setProgress(0);
          return;
        }

        const rawPercent = Math.round(
          Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)),
        );
        setProgress((prev) => (prev === rawPercent ? prev : rawPercent));
      });
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      setInstalledManually(true);
      setDeferredPrompt(null);
      setIosHint(false);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleInstallClick = async (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => {
    if (isInstalled) {
      e.preventDefault();
      return;
    }

    if (deferredPrompt) {
      e.preventDefault();
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setDeferredPrompt(null);
      }
      return;
    }

    const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    if (isIos) {
      e.preventDefault();
      setIosHint((prev) => !prev);
    }
  };

  const strokeDashoffset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;
  const appLabel = isAr ? "تحميل التطبيق" : "Get the App";

  return (
    <div
      className="fixed bottom-20 lg:bottom-8 end-5 z-40 flex flex-col items-end gap-3"
      aria-label={isAr ? "إجراءات سريعة" : "Quick actions"}
    >
      {iosHint && (
        <div className="w-64 rounded-2xl border border-onyx-border bg-onyx-surface/95 p-3.5 text-xs leading-relaxed text-onyx-text shadow-2xl">
          {isAr
            ? "لتثبيت التطبيق على iPhone: اضغط على زر المشاركة (Share) ثم اختر «إضافة إلى الشاشة الرئيسية»."
            : "To install on iPhone: tap Share, then choose “Add to Home Screen”."}
        </div>
      )}

      {/* Scroll To Top */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={
          isAr
            ? `العودة إلى الأعلى (${progress}%)`
            : `Scroll to top (${progress}%)`
        }
        title={isAr ? "إلى الأعلى" : "Back to top"}
        className={`relative flex items-center justify-center w-12 h-12 rounded-full bg-onyx-surface/95 border border-onyx-border text-onyx-text shadow-xl transition-all duration-300 cursor-pointer hover:border-onyx-icon/60 hover:text-onyx-icon hover:-translate-y-0.5 ${
          visible
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          viewBox="0 0 52 52"
          aria-hidden="true"
        >
          <circle
            cx="26"
            cy="26"
            r={RADIUS}
            fill="none"
            stroke="var(--onyx-border)"
            strokeWidth="2.5"
          />
          <circle
            cx="26"
            cy="26"
            r={RADIUS}
            fill="none"
            stroke="var(--onyx-icon)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            className="transition-[stroke-dashoffset] duration-100 ease-out"
          />
        </svg>

        <Icon icon={ICON_ARROW_UP} className="w-4 h-4 relative z-10" />
      </button>

      {/* Get the App */}
      {showAppButton && !isInstalled && (
        <a
          href={appHref}
          download="Onyx.apk"
          onClick={handleInstallClick}
          aria-label={appLabel}
          title={appLabel}
          className="group relative flex items-center justify-center w-12 h-12 rounded-full border border-onyx-border bg-onyx-surface/95 text-onyx-text shadow-xl hover:border-onyx-icon/60 hover:text-onyx-icon hover:-translate-y-0.5 transition-all duration-200"
        >
          <Icon
            icon={ICON_MOBILE_SCREEN}
            className="w-4 h-4 transition-transform duration-200 group-hover:scale-110"
          />
          <span className="pointer-events-none hidden sm:block absolute end-14 whitespace-nowrap rounded-xl border border-onyx-border bg-onyx-surface px-3 py-1.5 text-xs font-medium text-onyx-text shadow-lg opacity-0 translate-x-1 rtl:-translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
            {appLabel}
          </span>
        </a>
      )}
    </div>
  );
}
