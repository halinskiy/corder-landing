import Link from "next/link";
import type { Metadata } from "next";

import { ARTICLES, type ArticleKind } from "@/content/articles/registry";

const DATA_SOURCE = "projects/corder-landing/src/app/compare/page.tsx";

export const metadata: Metadata = {
  title: "Compare Corder with other meeting recorders",
  description:
    "How Corder compares with Granola, Otter, MacWhisper and other meeting recorders for Mac, plus guides to recording calls without a bot. Facts sourced and dated.",
  alternates: { canonical: "/compare/" },
};

const GROUPS: { kind: ArticleKind; heading: string }[] = [
  { kind: "vs", heading: "Corder compared" },
  { kind: "alternatives", heading: "Alternatives" },
  { kind: "guide", heading: "Guides" },
];

/**
 * /compare/ -- the hub that links every long-form page, so each one is two
 * clicks from the homepage (footer -> hub -> page) and crawlers find them.
 * Reads the same registry as the [slug] route and the sitemap.
 */
export default function CompareHubPage() {
  return (
    <main data-component="CompareHub" data-source={DATA_SOURCE} className="legal-page article-page">
      <div className="page-container py-16 md:py-24">
        <div className="mx-auto max-w-[1080px]">
          <h1 className="install-page__heading">Compare and guides</h1>
          <p className="install-page__sub">
            Corder next to the other meeting recorders people weigh it against, and how to
            record a call on a Mac without a bot.
          </p>
          <div className="legal-body">
            {GROUPS.map(({ kind, heading }) => {
              const items = ARTICLES.filter((a) => a.kind === kind);
              if (items.length === 0) return null;
              return (
                <section key={kind}>
                  <h2>{heading}</h2>
                  <ul className="compare-hub__list">
                    {items.map((a) => (
                      <li key={a.slug}>
                        <Link href={`/${a.slug}/`}>{a.h1}</Link>
                        <p>{a.hubLine}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
