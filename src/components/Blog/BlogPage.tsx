import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import {
  ICON_ARROW_LEFT,
  ICON_ARROW_RIGHT,
  ICON_CLOCK,
  Icon,
} from "@/components/Icons";
import { BLOG_POSTS, formatPostDate } from "@/data/site";
import PageHeader from "../PageHeader/PageHeader";

export default async function BlogPage() {
  const [t, locale] = await Promise.all([
    getTranslations("blog"),
    getLocale(),
  ]);
  const arrowIcon = locale === "ar" ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  return (
    <main className="bg-onyx-bg">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <section className="pb-20 lg:pb-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {BLOG_POSTS.map((post, idx) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group onyx-card flex flex-col rounded-3xl overflow-hidden hover:border-onyx-icon/50 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <Image
                    src={post.image}
                    alt={t(`items.${post.key}.title`)}
                    fill
                    sizes="(max-width: 768px) calc(100vw - 2rem), 540px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : undefined}
                  />
                </div>

                {/* Body */}
                <div className="flex flex-col flex-1 gap-3 p-6">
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

                  <h2 className="text-xl sm:text-[22px] font-bold leading-snug text-onyx-text group-hover:text-onyx-icon transition-colors">
                    {t(`items.${post.key}.title`)}
                  </h2>

                  <p className="text-[15px] leading-relaxed text-onyx-muted flex-1">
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
          </div>
        </div>
      </section>
    </main>
  );
}
