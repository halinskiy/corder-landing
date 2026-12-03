import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { ArticleShell } from "@/components/article/ArticleShell";
import { ARTICLES, findArticle } from "@/content/articles/registry";
import { ARTICLE_BODIES } from "@/content/articles/bodies";

/**
 * Long-form pages at the site root (/corder-vs-granola/, /granola-alternatives/,
 * ...). The registry in `src/content/articles/registry.ts` is the single list: this
 * route, the /compare/ hub and the sitemap all read it, so a page exists in
 * all three places or in none. Static export: every slug is generated at
 * build time and anything else is a 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const meta = findArticle((await params).slug);
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/${meta.slug}/` },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `/${meta.slug}/`,
      type: "article",
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = findArticle(slug);
  const Body = ARTICLE_BODIES[slug];
  if (!meta || !Body) notFound();
  return (
    <ArticleShell meta={meta}>
      <Body />
    </ArticleShell>
  );
}
