import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import {
  ICON_ARROW_LEFT,
  ICON_ARROW_RIGHT,
  ICON_CLOCK,
  Icon,
} from "@/components/Icons";
import ScrollReveal from "@/components/ScrollReveal";
import { BLOG_POSTS, formatPostDate } from "@/data/site";

export default async function BlogSection() {
  const [t, locale] = await Promise.all([
    getTranslations("blog"),
    getLocale(),
  ]);
  const arrowIcon = locale === "ar" ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="relative py-20 lg:py-28 bg-onyx-bg cv-auto">
      <div className="max-w-7xl mx-auto px-4">
        {/* ===== Header ===== */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 lg:mb-14">
          <div className="space-y-4">
            <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
              {t("eyebrow")}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-onyx-text">
              {t("title")}
            </h2>
          </div>

          <Link
            href="/blog"
            className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-surface text-onyx-text hover:border-onyx-icon/50 hover:bg-onyx-elevated transition-all shrink-0 w-fit"
          >
            <span>{t("allAdvice")}</span>
            <Icon
              icon={arrowIcon}
              className="w-3.5 h-3.5 text-onyx-icon transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            />
          </Link>
        </ScrollReveal>

        {/* ===== Posts Grid ===== */}
        <ScrollReveal
          delayMs={60}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group onyx-card flex flex-col rounded-2xl overflow-hidden hover:border-onyx-icon/50 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <Image
                  src={post.image}
                  alt={t(`items.${post.key}.title`)}
                  fill
                  sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 46vw, 390px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-5 sm:p-6 gap-2.5">
                <div className="flex items-center gap-3 text-xs text-onyx-muted">
                  <time dateTime={post.date}>
                    {formatPostDate(post.date, locale)}
                  </time>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Icon icon={ICON_CLOCK} className="w-3 h-3 text-onyx-icon" />
                    {t("readTime", { minutes: post.readMinutes })}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-onyx-text leading-snug group-hover:text-onyx-icon transition-colors">
                  {t(`items.${post.key}.title`)}
                </h3>

                <p className="text-sm leading-relaxed text-onyx-muted flex-1">
                  {t(`items.${post.key}.description`)}
                </p>

                <div className="pt-3 mt-1 border-t border-onyx-border/80 flex items-center gap-2 text-xs font-semibold text-onyx-icon">
                  <span>{t("readMore")}</span>
                  <Icon
                    icon={arrowIcon}
                    className="w-3 h-3 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
