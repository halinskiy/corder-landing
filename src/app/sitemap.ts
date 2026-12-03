import { execFileSync } from "node:child_process";

import type { MetadataRoute } from "next";

import { ARTICLES } from "@/content/articles/registry";

/**
 * XML sitemap: every indexable page, with a lastmod that is the date the
 * page's own sources last changed in git.
 *
 * Why git and not the build time: a lastmod that moves on every deploy
 * tells Bing and Google nothing, and both say they stop trusting it. The
 * deploy workflow checks out full history (`fetch-depth: 0`) so these
 * dates are real in CI; without history the entry simply has no lastmod.
 *
 * Pages marked noindex (install, login, signup, checkout, thanks, verify,
 * account) stay out on purpose. `dynamic = force-static` is required for
 * `output: "export"`.
 */
export const dynamic = "force-static";

const BASE = "https://getcorder.com";

type Route = {
  path: string;
  sources: string[];
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const ROUTES: Route[] = [
  {
    path: "/",
    sources: ["src/app/page.tsx", "content/copy.json", "src/components/sections"],
    changeFrequency: "weekly",
    priority: 1.0,
  },
  {
    path: "/compare/",
    sources: ["src/app/compare/page.tsx", "src/content/articles/registry.ts"],
    changeFrequency: "monthly",
    priority: 0.8,
  },
  ...ARTICLES.map((a) => ({
    path: `/${a.slug}/`,
    sources: [`src/content/articles/${a.slug}.tsx`, "src/content/competitors.ts"],
    changeFrequency: "monthly" as const,
    priority: 0.8,
  })),
  { path: "/case/", sources: ["src/app/case"], changeFrequency: "monthly", priority: 0.6 },
  { path: "/docs/mcp/", sources: ["src/app/docs/mcp"], changeFrequency: "monthly", priority: 0.5 },
  { path: "/docs/api/", sources: ["src/app/docs/api"], changeFrequency: "monthly", priority: 0.5 },
  { path: "/contact/", sources: ["src/app/contact/page.tsx"], changeFrequency: "yearly", priority: 0.5 },
  { path: "/contact/sales/", sources: ["src/app/contact/sales"], changeFrequency: "yearly", priority: 0.4 },
  { path: "/privacy-policy/", sources: ["src/app/privacy-policy"], changeFrequency: "yearly", priority: 0.4 },
  { path: "/refunds/", sources: ["src/app/refunds"], changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms/", sources: ["src/app/terms"], changeFrequency: "yearly", priority: 0.3 },
];

function lastChanged(sources: string[]): Date | undefined {
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...sources], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return iso ? new Date(iso) : undefined;
  } catch {
    return undefined;
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, sources, changeFrequency, priority }) => ({
    url: `${BASE}${path}`,
    lastModified: lastChanged(sources),
    changeFrequency,
    priority,
  }));
}
