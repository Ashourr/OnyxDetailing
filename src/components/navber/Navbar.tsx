"use client";

import { useEffect, useState, useCallback, useSyncExternalStore } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Link, useRouter, usePathname } from "../../../i18n/navigation";
import {
  ICON_CALENDAR_CHECK,
  ICON_HOUSE,
  ICON_IMAGES,
  ICON_MOON,
  ICON_NEWSPAPER,
  ICON_SHIELD_HALVED,
  ICON_SPRAY_CAN,
  ICON_SUN,
  ICON_TAGS,
  Icon,
} from "@/components/Icons";
import logo from "../../../public/images/logo.webp";
import { SITE_CONFIG } from "@/data/site";

type ThemeMode = "dark" | "light";

const themeListeners = new Set<() => void>();

function subscribeTheme(callback: () => void) {
  themeListeners.add(callback);
  return () => {
    themeListeners.delete(callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function setDocumentTheme(next: ThemeMode) {
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Ignore storage errors in private browsing
  }
  themeListeners.forEach((cb) => cb());
}

const links = [
  { href: "/", key: "home", icon: ICON_HOUSE },
  { href: "/services", key: "services", icon: ICON_SPRAY_CAN },
  { href: "/pricing", key: "pricing", icon: ICON_TAGS },
  { href: "/gallery", key: "gallery", icon: ICON_IMAGES },
  { href: "/about", key: "about", icon: ICON_SHIELD_HALVED },
  { href: "/blog", key: "blog", icon: ICON_NEWSPAPER },
] as const;

export default function NavbarOnyx() {
  const t = useTranslations("navbar");
  const locale = useLocale();
  const nextLocale = locale === "en" ? "ar" : "en";
  const router = useRouter();
  const pathname = usePathname();

  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    () => "dark",
  );
  const [scrolled, setScrolled] = useState(false);

  const changeLang = useCallback(() => {
    router.replace(pathname, { locale: nextLocale });
  }, [router, pathname, nextLocale]);

  const handleToggleTheme = useCallback(() => {
    setDocumentTheme(theme === "dark" ? "light" : "dark");
  }, [theme]);

  // Only update lang/dir if they actually differ (avoids forced style invalidation on mount)
  useEffect(() => {
    const targetDir = locale === "ar" ? "rtl" : "ltr";
    if (document.documentElement.lang !== locale) {
      document.documentElement.lang = locale;
    }
    if (document.documentElement.dir !== targetDir) {
      document.documentElement.dir = targetDir;
    }
  }, [locale]);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const next = window.scrollY > 18;
        setScrolled((prev) => (prev === next ? prev : next));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* ===== Header ===== */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 border-b ${
          scrolled
            ? "bg-onyx-bg/90 sm:backdrop-blur-xl border-onyx-border shadow-[0_10px_30px_-15px_rgba(0,0,0,0.45)]"
            : "bg-onyx-bg/70 sm:backdrop-blur-md border-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="max-w-7xl mx-auto px-4 h-16 lg:h-[72px] flex items-center justify-between gap-4"
        >
          {/* Brand */}
          <Link
            href="/"
            className="group shrink-0 flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-onyx-icon rounded-lg"
          >
            <Image
              src={logo}
              alt={t("logoAlt")}
              width={36}
              height={36}
              sizes="36px"
              loading="eager"
              className="w-9 h-9 rounded-xl object-cover border border-onyx-border group-hover:border-onyx-icon/60 transition-colors shadow-sm"
            />
            <div className="flex items-baseline gap-1 text-lg tracking-tight">
              <span className="font-bold text-onyx-text">
                {SITE_CONFIG.brandMain}
              </span>
              <span className="font-medium text-onyx-muted">
                {SITE_CONFIG.brandSub}
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-1 rounded-full border border-onyx-border/80 bg-onyx-surface/70 px-1.5 py-1">
            {links.map((l) => {
              const active = isActive(l.href);
              return (
                <li key={l.key}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                      active
                        ? "bg-onyx-elevated text-onyx-text shadow-sm"
                        : "text-onyx-muted hover:text-onyx-text hover:bg-onyx-phone"
                    }`}
                  >
                    {t(l.key)}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              type="button"
              onClick={changeLang}
              aria-label={
                locale === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"
              }
              title={locale === "en" ? "العربية" : "English"}
              className="h-9 px-3 rounded-xl border border-onyx-border bg-onyx-surface/70 text-xs font-semibold text-onyx-muted hover:text-onyx-text hover:border-onyx-icon/50 transition-colors cursor-pointer"
            >
              {locale === "en" ? "عربي" : "EN"}
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={
                theme === "light" ? "Switch to dark mode" : "Switch to light mode"
              }
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-onyx-border bg-onyx-surface/70 text-onyx-muted hover:text-onyx-icon hover:border-onyx-icon/50 transition-colors cursor-pointer"
            >
              <Icon
                icon={theme === "light" ? ICON_MOON : ICON_SUN}
                className="w-4 h-4"
              />
            </button>

            {/* Book CTA */}
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 h-9 px-4 rounded-xl text-xs sm:text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_6px_20px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all"
            >
              <Icon icon={ICON_CALENDAR_CHECK} className="w-3.5 h-3.5" />
              <span>{t("bookNow")}</span>
            </Link>
          </div>
        </nav>
      </header>

      {/* ===== Mobile Bottom Bar ===== */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-onyx-bg/95 border-t border-onyx-border shadow-[0_-8px_24px_rgba(0,0,0,0.2)]"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="grid grid-cols-6 h-16 px-1">
          {links.map((l) => {
            const active = isActive(l.href);
            return (
              <li key={l.key} className="flex items-center justify-center">
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex flex-col items-center justify-center gap-1 h-12 w-full rounded-xl transition-colors ${
                    active
                      ? "text-onyx-icon bg-onyx-icon/10"
                      : "text-onyx-muted hover:text-onyx-text"
                  }`}
                >
                  <Icon icon={l.icon} className="w-4 h-4" />
                  <span className="text-[10px] font-semibold leading-none truncate max-w-full px-1">
                    {t(l.key)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
