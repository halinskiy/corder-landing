/**
 * Registry of the long-form pages (comparisons, alternatives, guides).
 *
 * One list feeds three places: the [slug] route, the /compare/ hub and the
 * sitemap. Add a page here, write its body in `src/content/articles/<slug>.tsx`
 * and register the body in `src/content/articles/bodies.ts`.
 *
 * Facts about other products live in `src/content/competitors.ts` with the
 * URL they came from and the date they were checked. When a fact changes,
 * fix it there once and bump `updated` on the pages that show it. Never move
 * `updated` without a real edit: the visible date must match the content.
 */

export type ArticleKind = "vs" | "alternatives" | "guide";

export type ArticleMeta = {
  /** URL segment at the site root, e.g. "corder-vs-granola" -> /corder-vs-granola/ */
  slug: string;
  kind: ArticleKind;
  /** <title>; the root layout does not template article titles. */
  title: string;
  /** Visible H1. Phrased the way people ask the question. */
  h1: string;
  /** The answer in one paragraph, shown right under the H1. */
  lede: string;
  /** Meta description, about 150 characters. */
  description: string;
  /** One line under the link on the /compare/ hub. */
  hubLine: string;
  /** ISO dates. `updated` is shown on the page and used as dateModified. */
  published: string;
  updated: string;
};

/**
 * Slugs as named constants, so article bodies link to each other through
 * `articlePath(SLUGS.x)` and a renamed slug breaks the type check instead of
 * leaving a dead link.
 */
export const SLUGS = {
  vsGranola: "corder-vs-granola",
  vsOtter: "corder-vs-otter",
  vsMacWhisper: "corder-vs-macwhisper",
  granolaAlternatives: "granola-alternatives",
  otterAlternatives: "otter-alternatives",
  noBotGuide: "meeting-recorder-mac-without-bot",
  teamsGuide: "record-teams-meeting-mac",
} as const;

export type ArticleSlug = (typeof SLUGS)[keyof typeof SLUGS];

export function articlePath(slug: ArticleSlug): string {
  return `/${slug}/`;
}

export const ARTICLES: ArticleMeta[] = [
  {
    slug: SLUGS.vsGranola,
    kind: "vs",
    title: "Corder vs Granola: two Mac meeting recorders without a bot",
    h1: "Corder vs Granola",
    lede: "Granola is the better pick if you also work on Windows or a phone, or want shared folders for a team. Corder is the better pick if you want unlimited free transcription that runs on your Mac and want to keep the original audio and screen video as files.",
    description:
      "Corder and Granola both record Mac meetings without a bot. When each is the better pick, with platforms, storage and prices checked in December 2026.",
    hubLine:
      "Both record without a bot. Granola runs on more devices; Corder transcribes on your Mac for free and keeps the audio.",
    published: "2026-12-03",
    updated: "2026-12-03",
  },
  {
    slug: SLUGS.vsOtter,
    kind: "vs",
    title: "Corder vs Otter: meeting transcription on a Mac compared",
    h1: "Corder vs Otter",
    lede: "Otter is the better pick if you want live captions in Zoom or Meet, apps for Windows and phones, or a bot that joins and shares notes. Corder is the better pick for unlimited free transcription on your Mac, never a bot, and your audio kept as a file.",
    description:
      "Otter or Corder on a Mac: bot options, free plan limits, where transcription runs, what is stored, and prices as of December 2026, with sources.",
    hubLine:
      "Otter has live captions and apps everywhere. Corder never uses a bot and has no transcription cap on the free plan.",
    published: "2026-12-03",
    updated: "2026-12-03",
  },
  {
    slug: SLUGS.vsMacWhisper,
    kind: "vs",
    title: "Corder vs MacWhisper: transcribing files or live meetings on a Mac",
    h1: "Corder vs MacWhisper",
    lede: "MacWhisper is the better pick if most of your audio is files, if you would rather pay once than subscribe, or if you need subtitle formats like SRT. Corder is the better pick if most of your audio is calls and you want speaker labels and summaries without paying.",
    description:
      "MacWhisper is built around files, Corder around calls. What each does better on a Mac, with prices, formats and platforms checked in December 2026.",
    hubLine:
      "MacWhisper for files and a single payment; Corder for calls, with speaker labels and summaries on the free plan.",
    published: "2026-12-03",
    updated: "2026-12-03",
  },
  {
    slug: SLUGS.granolaAlternatives,
    kind: "alternatives",
    title: "Granola alternatives for Mac, including free and open source options",
    h1: "Granola alternatives for Mac",
    lede: "Look elsewhere if you want to keep the meeting audio, want transcription to run on your own Mac, or need more than the 30 days of history the free Granola plan shows. Anarlog, Meetily and Corder transcribe on your Mac for free, keep recordings as local files and never use a bot.",
    description:
      "Seven Granola alternatives for Mac users, from free open source apps that transcribe on your Mac to cloud services. Facts and prices checked December 2026.",
    hubLine:
      "Seven options, including three free apps that transcribe on your Mac and keep the recording.",
    published: "2026-12-03",
    updated: "2026-12-03",
  },
  {
    slug: SLUGS.otterAlternatives,
    kind: "alternatives",
    title: "Otter alternatives for Mac, with and without a bot",
    h1: "Otter alternatives for Mac",
    lede: "Look elsewhere if 300 free minutes a month and 30 minutes per conversation are not enough, or you want transcription on your Mac instead of in the cloud. Corder, Anarlog and Meetily transcribe meetings on your Mac for free with no bot; Fathom is a cloud option with unlimited free recordings.",
    description:
      "Eight Otter alternatives for Mac users: cloud notetakers, free apps that transcribe on your Mac, and a file transcriber. Checked December 2026.",
    hubLine:
      "Eight options for Mac users, from cloud notetakers to free apps that transcribe on your Mac.",
    published: "2026-12-03",
    updated: "2026-12-03",
  },
  {
    slug: SLUGS.noBotGuide,
    kind: "guide",
    title: "Which Mac apps record and transcribe meetings without a bot?",
    h1: "Which Mac apps record and transcribe meetings without a bot?",
    lede: "An app that captures audio on your Mac adds no participant to the call. Corder, Granola, Jamie, Anarlog, Meetily, Talat, MacWhisper, Bluedot and Hedy only work that way. Otter, Fathom, tl;dv, Fireflies, Grain, Read AI, Notta and Krisp can record without a bot too, next to a bot option.",
    description:
      "How meeting recorders work (a bot in the call or capture on your Mac), what the other side sees, and which Mac apps never use a bot. Checked December 2026.",
    hubLine:
      "The two ways recorders work, what the other side sees, and a sourced table of 17 apps.",
    published: "2026-12-03",
    updated: "2026-12-03",
  },
  {
    slug: SLUGS.teamsGuide,
    kind: "guide",
    title: "How to record and transcribe a Teams meeting on a Mac when bots are blocked",
    h1: "How to record and transcribe a Teams meeting on a Mac when bots are blocked",
    lede: "Use the Record button in Teams if your licence and your admin allow it: everyone is notified and the file goes to OneDrive or SharePoint. If you are a guest, from another company, or bots are blocked, record on your own Mac with an app that captures system audio, and tell people.",
    description:
      "Who can record a Microsoft Teams meeting, why notetaker bots get blocked, and how to record on your own Mac instead. Sourced from Microsoft docs.",
    hubLine:
      "The Teams recording rules from Microsoft's own docs, and what to do when you cannot press Record.",
    published: "2026-12-03",
    updated: "2026-12-03",
  },
];

export function findArticle(slug: string): ArticleMeta | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
