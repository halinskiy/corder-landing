import {
  BOT_LABEL,
  languagesLabel,
  openSourceLabel,
  type Product,
} from "@/content/competitors";

/**
 * Row builders for the comparison tables, so every page words a row the
 * same way and reads the value from src/content/competitors.ts.
 */

const NOT_STATED = "Not stated";

const ROWS = {
  bot: ["Bot in the call", (p: Product) => p.botNote],
  botShort: ["Bot", (p: Product) => BOT_LABEL[p.bot]],
  platforms: ["Platforms", (p: Product) => p.platforms],
  transcription: ["Where transcription runs", (p: Product) => p.transcription],
  storage: ["What is stored, and where", (p: Product) => p.storage],
  speakers: ["Speaker labels", (p: Product) => p.speakers ?? NOT_STATED],
  summaries: ["Summaries", (p: Product) => p.summaries ?? NOT_STATED],
  exports: ["Export", (p: Product) => p.exports ?? NOT_STATED],
  free: ["Free plan", (p: Product) => p.freePlan],
  paid: ["Cheapest paid plan (list price, December 2026)", (p: Product) => p.cheapestPaid],
  openSource: ["Open source", (p: Product) => openSourceLabel(p)],
  languages: ["Languages", (p: Product) => languagesLabel(p)],
  appTech: ["Mac app built with", (p: Product) => p.appTech ?? NOT_STATED],
} satisfies Record<string, [string, (p: Product) => string]>;

export type RowKey = keyof typeof ROWS;

/** Two (or more) products side by side: one row per key, one column per product. */
export function compareRows(products: Product[], keys: RowKey[]): string[][] {
  return keys.map((k) => {
    const [label, get] = ROWS[k];
    return [label, ...products.map(get)];
  });
}

/** Many products, one row each: the first column is the product name. */
export function listRows(products: Product[], keys: RowKey[]): string[][] {
  return products.map((p) => [p.name, ...keys.map((k) => ROWS[k][1](p))]);
}

/** Column headings for listRows, matching the keys. */
export function listHead(keys: RowKey[], first = "App"): string[] {
  return [first, ...keys.map((k) => ROWS[k][0])];
}
