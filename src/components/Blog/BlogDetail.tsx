import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import {
  ICON_ARROW_LEFT,
  ICON_ARROW_RIGHT,
  ICON_CLOCK,
  Icon,
} from "@/components/Icons";
import { formatPostDate, getBlogPostBySlug } from "@/data/site";

type ContentBlock = {
  type: "p" | "h2";
  text: string;
};

interface BlogDetailProps {
  blogID: string;
}

export default async function BlogDetail({ blogID }: BlogDetailProps) {
  const post = getBlogPostBySlug(blogID);
  if (!post) return null;

  const [t, locale] = await Promise.all([
    getTranslations("blog"),
    getLocale(),
  ]);
  const backArrow = locale === "ar" ? ICON_ARROW_RIGHT : ICON_ARROW_LEFT;
  const forwardArrow = locale === "ar" ? ICON_ARROW_LEFT : ICON_ARROW_RIGHT;

  const rawContent = t.raw(`items.${post.key}.content`);
  const content: ContentBlock[] = Array.isArray(rawContent) ? rawContent : [];

  return (
    <main className="bg-onyx-bg">
      <article className="pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="max-w-3xl mx-auto px-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-onyx-muted hover:text-onyx-icon transition-colors mb-8"
          >
            <Icon icon={backArrow} className="w-3.5 h-3.5" />
            <span>{t("backToBlog")}</span>
          </Link>

          <header className="flex flex-col gap-4 mb-10">
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium text-onyx-icon">
              <time dateTime={post.date}>
                {formatPostDate(post.date, locale)}
              </time>
              <span className="text-onyx-muted">·</span>
              <span className="inline-flex items-center gap-1.5 text-onyx-muted">
                <Icon icon={ICON_CLOCK} className="w-3.5 h-3.5 text-onyx-icon" />
                {t("readTime", { minutes: post.readMinutes })}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-onyx-text">
              {t(`items.${post.key}.title`)}
            </h1>

            <p className="text-base sm:text-lg text-onyx-muted leading-relaxed">
              {t(`items.${post.key}.description`)}
            </p>
          </header>

          <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-onyx-border bg-black mb-12 shadow-2xl">
            <Image
              src={post.image}
              alt={t(`items.${post.key}.title`)}
              fill
              sizes="(max-width: 768px) calc(100vw - 2rem), 768px"
              className="object-cover"
              preload
              fetchPriority="high"
            />
          </div>

          <div className="flex flex-col gap-5 text-onyx-muted text-base lg:text-lg leading-relaxed">
            {content.map((block, i) =>
              block.type === "h2" ? (
                <h2
                  key={i}
                  className="text-2xl sm:text-3xl font-bold text-onyx-text mt-4 tracking-tight"
                >
                  {block.text}
                </h2>
              ) : (
                <p key={i}>{block.text}</p>
              ),
            )}
          </div>

          {/* Bottom Article CTA */}
          <div className="mt-14 onyx-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-onyx-text">
                {t("ctaTitle")}
              </h2>
              <p className="text-sm text-onyx-muted leading-relaxed">
                {t("ctaDescription")}
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_10px_25px_var(--onyx-glow)] hover:opacity-95 transition-all shrink-0"
            >
              <span>{t("ctaButton")}</span>
              <Icon
                icon={forwardArrow}
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
