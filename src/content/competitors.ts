/**
 * Facts about Corder and the products it is compared with, one object per
 * product. Every table on the article pages (src/content/articles/*.tsx)
 * reads from here, so a fact is fixed in one place.
 *
 * Source of every competitor value: research/ai-visibility/COMPETITOR-FACTS.md,
 * which records the vendor page each fact came from, read on 2026-12-03.
 * Rules for editing:
 * - Only vendor pages count. Third party articles stay out.
 * - Prices are list prices. Holiday promos (Black Friday, Cyber Monday) are
 *   ignored; check them again after the holiday period.
 * - Where the vendor page is silent, write "not listed" or "not stated",
 *   never "no".
 * - When a value changes, update `checked` and bump `updated` on every page
 *   in src/content/articles/registry.ts that shows it.
 */

export type BotUse = "never" | "optional" | "always";

export type SourceRef = { label: string; url: string };

export type ProductId =
  | "corder"
  | "granola"
  | "otter"
  | "macwhisper"
  | "anarlog"
  | "meetily"
  | "jamie"
  | "talat"
  | "hedy"
  | "bluedot"
  | "krisp"
  | "fathom"
  | "fireflies"
  | "tldv"
  | "notta"
  | "grain"
  | "readai";

export type Product = {
  id: ProductId;
  name: string;
  /** Earlier names people may still search for. */
  formerly?: string;
  url: string;
  /** never: the app only captures audio on your computer. optional: a bot is one of the ways it records. */
  bot: BotUse;
  /** One short phrase on how it records, for tables. */
  botNote: string;
  platforms: string;
  /** Where transcription runs. */
  transcription: string;
  /** What is kept, and where. */
  storage: string;
  freePlan: string;
  /** Cheapest paid plan, list price. Pages add "as of December 2026". */
  cheapestPaid: string;
  /** Licence when the code is public, null when it is closed. */
  openSource: string | null;
  /** null when the vendor gives no clear number. */
  languages: string | null;
  /** What the Mac app is built with, only where verified. */
  appTech: string | null;
  /** Filled only for products with their own "Corder vs X" page. */
  speakers?: string;
  summaries?: string;
  exports?: string;
  sources: SourceRef[];
  checked: "2026-12-03";
};

export const CHECKED = "2026-12-03";

export const PRODUCTS: Record<ProductId, Product> = {
  corder: {
    id: "corder",
    name: "Corder",
    url: "https://getcorder.com/",
    bot: "never",
    botNote: "Never. Records your microphone and the system audio on your Mac as two separate tracks",
    platforms: "macOS 14.2 or later on Apple Silicon (M1 and newer). Intel Macs, Windows and phones are not supported",
    transcription:
      "On your Mac, with a local Whisper model. The audio is not uploaded for transcription",
    storage:
      "Audio, transcript and screen video stay in a folder on your Mac until you delete them. With an account, the transcript text also syncs to your Corder account unless you switch sync off",
    freePlan:
      "Everything is free. Without an account it keeps 2 recordings at a time; a free account removes that cap",
    cheapestPaid: "None, Corder is free",
    openSource: "GPL-3.0",
    languages: "40+, detected automatically, including calls that switch language",
    appTech: "Native Swift",
    speakers: "Worked out on your Mac. Microphone and system audio are separate tracks, which is how it tells you apart from everyone else",
    summaries:
      "Summaries and chapters with a free account, written by Google Gemini from the transcript text, or by a local model in Ollama or LM Studio",
    exports: "Transcript as Markdown or JSON, plus the audio and the screen video",
    sources: [
      { label: "Corder: features and FAQ", url: "https://getcorder.com/" },
      { label: "Corder source code on GitHub", url: "https://github.com/halinskiy/Corder" },
    ],
    checked: "2026-12-03",
  },

  granola: {
    id: "granola",
    name: "Granola",
    url: "https://www.granola.ai/",
    bot: "never",
    botNote: "Never. The desktop app uses your computer audio (microphone and system output)",
    platforms:
      "macOS 14.2 or later, Windows, iOS, Android, Apple Watch. The phone app cannot capture audio from meeting apps",
    transcription: "Cloud. Audio streams to the Granola transcription provider in real time",
    storage:
      "No audio or video is saved. Transcripts and notes live in your Granola account",
    freePlan: "Basic: notes from the last 30 days visible, older ones locked until you upgrade",
    cheapestPaid: "Business: $14 per user a month",
    openSource: null,
    languages: "31 on desktop, 17 on mobile",
    appTech: null,
    speakers:
      "Participant display names in Google Meet, Zoom and Teams on desktop; otherwise Me (microphone) and Them (system audio)",
    summaries: "AI notes and summaries on every plan",
    exports: "CSV of titles, summaries and transcripts, sent by email. No audio",
    sources: [
      { label: "Granola: pricing", url: "https://www.granola.ai/pricing" },
      {
        label: "Granola help center: transcription",
        url: "https://docs.granola.ai/help-center/taking-notes/transcription.md",
      },
      {
        label: "Granola help center: languages",
        url: "https://docs.granola.ai/help-center/customising-granola/multi-language.md",
      },
      {
        label: "Granola docs, full text (install requirements, exporting notes)",
        url: "https://docs.granola.ai/llms-full.txt",
      },
      { label: "Granola blog: Series C", url: "https://www.granola.ai/blog/series-c" },
    ],
    checked: "2026-12-03",
  },

  otter: {
    id: "otter",
    name: "Otter",
    url: "https://otter.ai/",
    bot: "optional",
    botNote:
      "Optional. The Otter notetaker joins Zoom, Teams and Google Meet; the desktop app records without a bot",
    platforms:
      "Mac (macOS 13 or later, Intel and Apple Silicon) and Windows apps, iOS, Android, web, Chrome extension",
    transcription: "Cloud, on speech models Otter hosts itself",
    storage: "Conversations and their audio are kept in your Otter workspace",
    freePlan:
      "Basic: 300 minutes a month, 30 minutes per conversation, your 25 most recent conversations",
    cheapestPaid: "Pro: $8.33 a month billed yearly, or $16.99 monthly",
    openSource: null,
    languages: "17 listed on the pricing page",
    appTech: null,
    speakers: "Speaker identification by name",
    summaries: "Summaries with action items",
    exports: "Basic: mp3 and txt. Pro adds pdf, docx and srt. Business adds bulk export",
    sources: [
      { label: "Otter: pricing", url: "https://otter.ai/pricing" },
      { label: "Otter: desktop app", url: "https://otter.ai/desktop" },
      {
        label: "Otter blog: introducing the Otter desktop app",
        url: "https://otter.ai/blog/introducing-the-otter-desktop-app",
      },
      {
        label: "Otter blog: 27 new languages (November 2026)",
        url: "https://otter.ai/blog/otter-ai-announces-its-biggest-multilingual-leap-yet-27-new-languages-and-multilingual-capabilities",
      },
    ],
    checked: "2026-12-03",
  },

  macwhisper: {
    id: "macwhisper",
    name: "MacWhisper",
    url: "https://goodsnooze.gumroad.com/l/macwhisper",
    bot: "never",
    botNote:
      "Never. Records your microphone or system audio on your Mac; its main use is transcribing files",
    platforms:
      "macOS 14 or later, M series Macs (also works on Intel). Separate iPhone and iPad app",
    transcription:
      "On your Mac. Pro adds optional cloud transcription (OpenAI, ElevenLabs, Deepgram, Groq, Gladia)",
    storage: "Files on your Mac. A .whisper file keeps the original audio and your edits",
    freePlan: "MacWhisper Free: file transcription and exports; some models and features are Pro only",
    cheapestPaid: "Pro: €69, paid once",
    openSource: null,
    languages: "100",
    appTech: "Native macOS app (as the developer describes it)",
    speakers: "Pro: speaker diarization and voice recognition across files",
    summaries: "Pro, through your own AI keys (OpenAI, Claude, Groq, Ollama and others)",
    exports: "srt, vtt, csv, docx, pdf, Markdown, html and .whisper",
    sources: [
      {
        label: "MacWhisper product page on Gumroad",
        url: "https://goodsnooze.gumroad.com/l/macwhisper",
      },
    ],
    checked: "2026-12-03",
  },

  anarlog: {
    id: "anarlog",
    name: "Anarlog",
    formerly: "Char, and before that Hyprnote",
    url: "https://anarlog.so/",
    bot: "never",
    botNote: "Never. Captures system audio on your computer",
    platforms: "macOS (Apple Silicon and Intel); Windows and Linux in beta",
    transcription:
      "On your device (supported Apple Silicon) or through your own API keys on the free plan; hosted on Pro",
    storage: "Notes and transcripts in a local database; recordings are local files",
    freePlan: "Unlimited transcription on your device, local recordings",
    cheapestPaid: "Pro: $14 per person a month, or $140 a year",
    openSource: "MIT (community app)",
    languages: "45+",
    appTech: "Native Rust (GPUI)",
    sources: [
      { label: "Anarlog blog: Char is now Anarlog", url: "https://anarlog.so/blog/char-is-now-anarlog/" },
      { label: "Anarlog: pricing", url: "https://anarlog.so/pricing/" },
      { label: "Anarlog: download", url: "https://anarlog.so/download" },
      { label: "Anarlog source code on GitHub", url: "https://github.com/fastrepl/anarlog" },
    ],
    checked: "2026-12-03",
  },

  meetily: {
    id: "meetily",
    name: "Meetily",
    url: "https://meetily.ai/",
    bot: "never",
    botNote: "Never. Captures system audio and microphone on your device",
    platforms: "macOS on Apple Silicon, Windows x64, Linux (free Community Edition)",
    transcription: "On your device (Whisper or Parakeet)",
    storage: "Recordings and transcripts stored on your computer",
    freePlan: "Community Edition: local transcription and summaries, no speaker identification",
    cheapestPaid: "Pro: $10 per user a month billed yearly ($120 a year)",
    openSource: "MIT (core)",
    languages: null,
    appTech: "Tauri (Rust with a web interface)",
    sources: [
      { label: "Meetily: homepage", url: "https://meetily.ai/" },
      { label: "Meetily: pricing", url: "https://meetily.ai/pricing" },
      {
        label: "Meetily source code on GitHub",
        url: "https://github.com/Zackriya-Solutions/meetily",
      },
    ],
    checked: "2026-12-03",
  },

  jamie: {
    id: "jamie",
    name: "Jamie",
    url: "https://www.meetjamie.ai/",
    bot: "never",
    botNote: "Never. Runs on your device, no meeting bot",
    platforms: "Mac, Windows, iPhone",
    transcription: "Cloud, with storage and processing in the EEA, Switzerland and the UK",
    storage:
      "Audio is streamed, not stored, except a few seconds per speaker when Speaker Clips is on",
    freePlan: "10 AI notes a month, meetings up to 30 minutes",
    cheapestPaid: "Plus: €21 a month on yearly billing",
    openSource: null,
    languages: "99+",
    appTech: null,
    sources: [
      { label: "Jamie: pricing", url: "https://www.meetjamie.ai/pricing" },
      { label: "Jamie: homepage", url: "https://www.meetjamie.ai/" },
    ],
    checked: "2026-12-03",
  },

  talat: {
    id: "talat",
    name: "Talat",
    url: "https://talat.app/",
    bot: "never",
    botNote: "Never. Captures two audio streams on your computer",
    platforms: "macOS 15 or later on Apple Silicon, Windows 10 or later, iPhone, Apple Watch",
    transcription: "On your device by default",
    storage: "Local database on your computer",
    freePlan: "10 hours of recording, no account; after that you can search and export but not record",
    cheapestPaid: "$9 a month, $89 a year, or $189 once for a lifetime licence",
    openSource: null,
    languages: null,
    appTech: null,
    sources: [{ label: "Talat: homepage and pricing", url: "https://talat.app/" }],
    checked: "2026-12-03",
  },

  hedy: {
    id: "hedy",
    name: "Hedy",
    url: "https://www.hedy.ai/",
    bot: "never",
    botNote: "Never",
    platforms: "Mac, iPhone, Apple Watch, Windows, Android",
    transcription: "On your device by default",
    storage: "Not stated in detail on the pages we read",
    freePlan: "Up to 5 hours a month",
    cheapestPaid: "Pro: $12.99 a month, $99.99 a year, or $299 for a lifetime licence",
    openSource: null,
    languages: "30+",
    appTech: null,
    sources: [
      { label: "Hedy: homepage", url: "https://www.hedy.ai/" },
      { label: "Hedy: pricing", url: "https://www.hedy.ai/pricing" },
    ],
    checked: "2026-12-03",
  },

  bluedot: {
    id: "bluedot",
    name: "Bluedot",
    url: "https://www.bluedothq.com/",
    bot: "never",
    botNote: "Never. The Chrome extension or desktop app captures the meeting",
    platforms:
      "Mac (macOS 12.3 or later on Apple Silicon), Windows 10 or later, Chrome extension, iOS, Android, Apple Watch",
    transcription: "Hosted (details not stated)",
    storage: "Hosted. Recordings are deleted some time after you cancel",
    freePlan: "5 meetings in total",
    cheapestPaid: "Basic: $14 a month billed yearly, or $18 monthly (audio only, 1 hour per meeting)",
    openSource: null,
    languages: "100+",
    appTech: null,
    sources: [
      { label: "Bluedot: pricing", url: "https://www.bluedothq.com/pricing" },
      { label: "Bluedot: desktop app", url: "https://www.bluedothq.com/desktop" },
    ],
    checked: "2026-12-03",
  },

  krisp: {
    id: "krisp",
    name: "Krisp",
    url: "https://krisp.ai/",
    bot: "optional",
    botNote: "No bot by default; the plan table also lists recording with a bot",
    platforms: "macOS, Windows, iOS, Android",
    transcription: "Not clearly stated; recordings are hosted",
    storage: "Hosted, with storage quotas (Core 10 GB, Advanced 60 GB)",
    freePlan: "No free plan listed; free for 7 days as a trial",
    cheapestPaid: "Core: $8 a month billed yearly, or $16 monthly",
    openSource: null,
    languages: "16+ on the pricing page, 17+ on the notetaker page",
    appTech: null,
    sources: [
      { label: "Krisp: pricing", url: "https://krisp.ai/pricing/" },
      { label: "Krisp: AI note taker", url: "https://krisp.ai/ai-note-taker/" },
    ],
    checked: "2026-12-03",
  },

  fathom: {
    id: "fathom",
    name: "Fathom",
    url: "https://www.fathom.ai/",
    bot: "optional",
    botNote: "Optional. Recording without a bot is a beta, on Mac only",
    platforms: "Mac and Windows desktop apps, iOS, web",
    transcription: "Cloud",
    storage: "Recordings stored by Fathom without a storage cap; transcript only mode keeps no recording",
    freePlan: "Unlimited recordings and transcriptions; some AI features limited",
    cheapestPaid:
      "$16 a month billed yearly, or $20 monthly, for one user (Team: $15 per user yearly, minimum 2 users)",
    openSource: null,
    languages: null,
    appTech: "Electron (installers are served from an Electron update server)",
    sources: [
      { label: "Fathom: pricing", url: "https://www.fathom.ai/pricing" },
      { label: "Fathom: what is new", url: "https://www.fathom.ai/whats-new" },
      { label: "Fathom help: desktop app installers", url: "https://help.fathom.video/en/articles/449088" },
    ],
    checked: "2026-12-03",
  },

  fireflies: {
    id: "fireflies",
    name: "Fireflies",
    url: "https://fireflies.ai/",
    bot: "optional",
    botNote:
      "Optional. The Fireflies Notetaker joins by default; the desktop app and Chrome extension can record without it",
    platforms: "Mac (macOS 12 or later) and Windows apps, iOS, Android, web, Chrome extension",
    transcription: "Cloud",
    storage:
      "Bot recordings stored in Fireflies. Without the bot, only the transcript and summary are kept, with no speaker labels",
    freePlan:
      "Unlimited transcription for shared bot meetings, the Chrome extension and the phone app; 400 minutes of storage per team",
    cheapestPaid: "Pro: $10 per seat a month billed yearly, or $18 monthly",
    openSource: null,
    languages: "100+ on the pricing card; the FAQ calls English the main supported language",
    appTech: null,
    sources: [
      { label: "Fireflies: pricing", url: "https://fireflies.ai/pricing" },
      { label: "Fireflies: desktop app", url: "https://fireflies.ai/desktop" },
      {
        label: "Fireflies guide: recording without a bot on the desktop app",
        url: "https://guide.fireflies.ai/articles/6666374717-how-to-record-meetings-without-a-bot-on-the-fireflies-desktop-app",
      },
    ],
    checked: "2026-12-03",
  },

  tldv: {
    id: "tldv",
    name: "tl;dv",
    url: "https://tldv.io/",
    bot: "optional",
    botNote: "Optional. The desktop app records system audio without a bot (audio only)",
    platforms: "Mac (Apple Silicon and Intel) and Windows apps, web, Chrome extension, mobile app",
    transcription: "Cloud",
    storage: "Recordings in your tl;dv library; the free plan keeps them 3 months",
    freePlan: "Unlimited recordings and transcripts, kept 3 months; full AI notes for the first 10 meetings",
    cheapestPaid: "Pro: €18 per seat a month billed yearly, or €29 monthly",
    openSource: null,
    languages: "100+ on the homepage, 30+ in the help center",
    appTech: null,
    sources: [
      { label: "tl;dv: pricing", url: "https://tldv.io/app/pricing/" },
      {
        label: "tl;dv help: limits of the free plan",
        url: "https://intercom.help/tldv/en/articles/8919450-what-are-the-limits-of-the-free-plan",
      },
      {
        label: "tl;dv help: recording without a bot",
        url: "https://intercom.help/tldv/en/articles/14433337-recording-without-a-bot",
      },
    ],
    checked: "2026-12-03",
  },

  notta: {
    id: "notta",
    name: "Notta",
    url: "https://www.notta.ai/en",
    bot: "optional",
    botNote: "Optional. Notta Desktop records without a bot joining",
    platforms: "Mac (macOS 13 or later) and Windows (beta) desktop apps, web, iOS, Android, Chrome extension",
    transcription:
      "Cloud by default. Privacy Mode (Pro) transcribes on your computer and works offline",
    storage: "Cloud by default; Privacy Mode saves to a folder you choose",
    freePlan: "120 minutes a month, up to 3 minutes per conversation",
    cheapestPaid: "Pro: $8.17 a month billed yearly ($97.99 a year)",
    openSource: null,
    languages: "58; bilingual transcription in 23",
    appTech: null,
    sources: [
      { label: "Notta: pricing", url: "https://www.notta.ai/en/pricing" },
      { label: "Notta: Notta Desktop", url: "https://www.notta.ai/en/features/notta-desktop" },
      { label: "Notta: recording without a bot", url: "https://www.notta.ai/en/features/bot-free" },
    ],
    checked: "2026-12-03",
  },

  grain: {
    id: "grain",
    name: "Grain",
    url: "https://grain.com/",
    bot: "optional",
    botNote:
      "Optional. Desktop capture without a bot is on every plan (computer audio; video needs the bot)",
    platforms: "Mac and Windows desktop apps, web",
    transcription: "Cloud, hosted on AWS in the USA",
    storage: "Hosted by Grain",
    freePlan: "Unlimited meetings up to 45 minutes each, 30 days of meeting history",
    cheapestPaid: "Pro: $15 a month billed yearly, or $19 monthly",
    openSource: null,
    languages: "100+ on the homepage, 130+ in the FAQ",
    appTech: null,
    sources: [
      { label: "Grain: pricing and FAQ", url: "https://grain.com/pricing" },
      { label: "Grain: download", url: "https://grain.com/download" },
    ],
    checked: "2026-12-03",
  },

  readai: {
    id: "readai",
    name: "Read AI",
    url: "https://www.read.ai/",
    bot: "optional",
    botNote: "Optional. Read Assistant joins Zoom, Teams and Meet; the desktop app records without a bot",
    platforms:
      "macOS 14 or later (Apple Silicon and Intel), Windows 10 or later, iOS, Android, web, Chrome extension",
    transcription: "Cloud",
    storage: "Hosted; unlimited storage on paid plans",
    freePlan: "5 meeting transcripts a month, meetings up to 1 hour",
    cheapestPaid: "Pro: $15 a month billed yearly, or $19.75 monthly",
    openSource: null,
    languages: "16 in the plan table, 20+ on the homepage",
    appTech: null,
    sources: [
      { label: "Read AI: plans and pricing", url: "https://www.read.ai/plans-pricing" },
      { label: "Read AI: desktop app", url: "https://www.read.ai/desktop" },
    ],
    checked: "2026-12-03",
  },
};

export const BOT_LABEL: Record<BotUse, string> = {
  never: "Never",
  optional: "Optional",
  always: "Always",
};

/** Table cell for the open source row. */
export function openSourceLabel(p: Product): string {
  return p.openSource ? `Yes, ${p.openSource}` : "No, closed source";
}

/** Table cell for the languages row. */
export function languagesLabel(p: Product): string {
  return p.languages ?? "Count not stated";
}

/** Name with any former names, for the first mention on a page. */
export function nameWithHistory(p: Product): string {
  return p.formerly ? `${p.name} (formerly ${p.formerly})` : p.name;
}

/**
 * The combined source list for a page: every product it mentions plus any
 * extra references, with each URL listed once so the list never repeats a link.
 */
export function sourcesFor(ids: ProductId[], extra: SourceRef[] = []): SourceRef[] {
  const seen = new Set<string>();
  const out: SourceRef[] = [];
  for (const s of [...ids.flatMap((id) => PRODUCTS[id].sources), ...extra]) {
    if (seen.has(s.url)) continue;
    seen.add(s.url);
    out.push(s);
  }
  return out;
}
