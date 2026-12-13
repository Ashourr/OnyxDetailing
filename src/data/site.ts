import type { StaticImageData } from "next/image";

import exteriorImg from "../../public/images/service_1.webp";
import interiorImg from "../../public/images/service_2.webp";
import fullImg from "../../public/images/service_3.webp";
import ceramicImg from "../../public/images/service_4.webp";
import paintImg from "../../public/images/service_5.webp";
import engineImg from "../../public/images/service_6.webp";

import imgSchedule from "../../public/images/detail-schedule.webp";
import imgCeramic from "../../public/images/ceramic-vs-wax.webp";
import imgHabits from "../../public/images/paint-habits.webp";
import imgFirstDetail from "../../public/images/why-onyx.webp";

import classicAfter from "../../public/images/classicAfter.webp";
import classicBefore from "../../public/images/classicBefore.webp";
import mercedesBefore from "../../public/images/ba-mercedes-before.webp";
import mercedesAfter from "../../public/images/ba-mercedes-after.webp";
import porscheBefore from "../../public/images/ba-porsche-before.webp";
import porscheAfter from "../../public/images/ba-porsche-after.webp";
import hatchbackAfter from "../../public/images/hatchbackAfter.webp";
import hatchbackBefore from "../../public/images/hatchbackBefore.webp";
import escaladeAfter from "../../public/images/escaladeAfter.webp";
import escaladeBefore from "../../public/images/escaladeBefore.webp";
import p911After from "../../public/images/p911After.webp";
import p911Before from "../../public/images/p911Before.webp";

export const SITE_CONFIG = {
  brandMain: "Onyx",
  brandSub: "Detailing",
  phoneHref: "tel:+15550132460",
  phoneRaw: "+15550132460",
  phoneDisplay: "(555) 013-2460",
  email: "hello@onyxdetailing.com",
  apkHref: "/app/Onyx.apk",
} as const;

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export interface ServiceItem {
  slug:
    | "exterior-detail"
    | "interior-deep-clean"
    | "full-detail"
    | "ceramic-coating"
    | "paint-correction"
    | "engine-bay-and-extras";
  key: "exterior" | "interior" | "full" | "ceramic" | "paint" | "engine";
  bookingKey:
    | "exterior-detail"
    | "interior-deep-clean"
    | "full-detail"
    | "ceramic-coating"
    | "paint-correction"
    | "not-sure";
  price: number;
  image: StaticImageData;
  featured?: boolean;
}

export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    slug: "exterior-detail",
    key: "exterior",
    bookingKey: "exterior-detail",
    price: 89,
    image: exteriorImg,
  },
  {
    slug: "interior-deep-clean",
    key: "interior",
    bookingKey: "interior-deep-clean",
    price: 129,
    image: interiorImg,
  },
  {
    slug: "full-detail",
    key: "full",
    bookingKey: "full-detail",
    price: 189,
    image: fullImg,
    featured: true,
  },
  {
    slug: "ceramic-coating",
    key: "ceramic",
    bookingKey: "ceramic-coating",
    price: 699,
    image: ceramicImg,
  },
  {
    slug: "paint-correction",
    key: "paint",
    bookingKey: "paint-correction",
    price: 349,
    image: paintImg,
  },
  {
    slug: "engine-bay-and-extras",
    key: "engine",
    bookingKey: "not-sure",
    price: 49,
    image: engineImg,
  },
] as const;

export type ServiceSlug = ServiceItem["slug"];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_LIST.find((s) => s.slug === slug);
}

export interface PricingPackage {
  key: "wash" | "full" | "ceramic";
  bookingService: "maintenance-wash" | "full-detail" | "ceramic-coating";
  featured: boolean;
  prices: { sedan: number; suv: number };
}

export const PRICING_PACKAGES: readonly PricingPackage[] = [
  {
    key: "wash",
    bookingService: "maintenance-wash",
    featured: false,
    prices: { sedan: 59, suv: 79 },
  },
  {
    key: "full",
    bookingService: "full-detail",
    featured: true,
    prices: { sedan: 189, suv: 229 },
  },
  {
    key: "ceramic",
    bookingService: "ceramic-coating",
    featured: false,
    prices: { sedan: 699, suv: 799 },
  },
] as const;

export interface GalleryItem {
  key: "classic" | "mercedes" | "porsche" | "hatchback" | "escalade" | "p911";
  before: StaticImageData;
  after: StaticImageData;
}

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  { key: "classic", before: classicBefore, after: classicAfter },
  { key: "mercedes", before: mercedesBefore, after: mercedesAfter },
  { key: "porsche", before: porscheBefore, after: porscheAfter },
  { key: "hatchback", before: hatchbackBefore, after: hatchbackAfter },
  { key: "escalade", before: escaladeBefore, after: escaladeAfter },
  { key: "p911", before: p911Before, after: p911After },
] as const;

export const HOME_GALLERY_ITEMS: readonly GalleryItem[] = GALLERY_ITEMS.filter(
  (item) => item.key === "mercedes" || item.key === "porsche",
);

export interface BlogPostItem {
  slug:
    | "how-often-should-you-detail-your-car-in-arizona"
    | "ceramic-coating-vs-wax-what-the-difference-really-is"
    | "5-habits-that-quietly-ruin-your-paint"
    | "what-to-expect-from-your-first-mobile-detail";
  key: "schedule" | "ceramic" | "habits" | "firstDetail";
  image: StaticImageData;
  date: string;
  readMinutes: number;
}

export const BLOG_POSTS: readonly BlogPostItem[] = [
  {
    slug: "how-often-should-you-detail-your-car-in-arizona",
    key: "schedule",
    image: imgSchedule,
    date: "2026-08-12",
    readMinutes: 4,
  },
  {
    slug: "ceramic-coating-vs-wax-what-the-difference-really-is",
    key: "ceramic",
    image: imgCeramic,
    date: "2026-07-28",
    readMinutes: 5,
  },
  {
    slug: "5-habits-that-quietly-ruin-your-paint",
    key: "habits",
    image: imgHabits,
    date: "2026-07-10",
    readMinutes: 3,
  },
  {
    slug: "what-to-expect-from-your-first-mobile-detail",
    key: "firstDetail",
    image: imgFirstDetail,
    date: "2026-06-22",
    readMinutes: 4,
  },
] as const;

export type BlogSlug = BlogPostItem["slug"];

export function getBlogPostBySlug(slug: string): BlogPostItem | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string, locale: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}
