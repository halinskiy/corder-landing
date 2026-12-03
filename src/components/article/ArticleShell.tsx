import Link from "next/link";
import type { ReactNode } from "react";

import type { ArticleMeta } from "@/content/articles/registry";

const DATA_SOURCE = "projects/corder-landing/src/components/article/ArticleShell.tsx";

const SITE_URL = "https://getcorder.com";

/** "2026-12-03" -> "3 December 2026", fixed in UTC so the build never shifts a day. */
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Shell for the long-form pages (comparisons, alternatives, guides).
 *
 * Same `.legal-page` reading column as the privacy policy and docs, so the
 * articles read as part of one publication. Order matters for answer
 * engines: the H1 and the one-paragraph answer come first, then who wrote
 * it and when, then the body. The disclosure is plain text on purpose:
 * these pages are written by the maker and say so.
 */
export function ArticleShell({ meta, children }: { meta: ArticleMeta; children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.h1,
    description: meta.description,
    url: `${SITE_URL}/${meta.slug}/`,
    datePublished: meta.published,
    dateModified: meta.updated,
    inLanguage: "en",
    author: { "@type": "Organization", name: "Corder", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#org` },
    about: { "@id": `${SITE_URL}/#software` },
  };

  return (
    <main
      data-component="ArticlePage"
      data-source={DATA_SOURCE}
      className="legal-page article-page"
    >
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-container py-16 md:py-24">
        <article className="mx-auto max-w-[1080px]">
          <h1 className="install-page__heading">{meta.h1}</h1>
          <p className="install-page__sub article-page__lede">{meta.lede}</p>
          <p className="article-page__meta">
            Written by the team that makes Corder. Updated{" "}
            <time dateTime={meta.updated}>{formatDate(meta.updated)}</time>.
          </p>

          <div className="legal-body article-page__body">{children}</div>

          <div className="article-page__cta">
            <Link
              href="/install/"
              className="cta-pill cta-pill--primary inline-flex h-14 w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 text-[17px] font-medium md:w-auto md:min-w-[260px] md:px-9"
            >
              Download Corder for Mac
            </Link>
            <Link href="/compare/" className="article-page__more">
              More comparisons and guides
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}

/**
 * A comparison table that stays a real `<table>` (answer engines and
 * screen readers read headers; a grid of divs loses them). Wide tables
 * scroll sideways inside their wrapper on phones instead of squeezing.
 */
export function FactTable({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="article-table-wrap" role="region" aria-label={caption} tabIndex={0}>
      {/* An empty first heading means "label | product | product": a side by
          side comparison, laid out with even product columns. Anything else
          is a list (one product per row) and sizes its columns to content. */}
      <table className={`legal-table article-table${head[0] === "" ? " article-table--compare" : ""}`}>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) =>
                j === 0 ? (
                  <th key={j} scope="row">
                    {c}
                  </th>
                ) : (
                  <td key={j}>{c}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Numbered source list under a table or section: where every outside fact came from. */
export function Sources({ items }: { items: { label: string; url: string }[] }) {
  return (
    <ol className="article-sources">
      {items.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noopener noreferrer nofollow">
            {s.label}
          </a>
        </li>
      ))}
    </ol>
  );
}
