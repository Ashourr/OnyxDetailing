import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import BlogDetail from "@/components/Blog/BlogDetail";
import Loading from "../../loading";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Car care guides and detailing tips from the Onyx mobile detailing studio.",
};

interface PageProps {
  params: Promise<{ locale: string; blogID: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ blogID: post.slug }));
}

async function BlogDetailContent({ params }: PageProps) {
  const { locale, blogID } = await params;
  setRequestLocale(locale);

  const post = getBlogPostBySlug(blogID);
  if (!post) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "blog" });
  const title = t(`items.${post.key}.title`);
  const description = t(`items.${post.key}.description`);

  return (
    <>
      <title>{`${title} | Onyx Detailing`}</title>
      <meta name="description" content={description} />
      <BlogDetail blogID={post.slug} />
    </>
  );
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}
