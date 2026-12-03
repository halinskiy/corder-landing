import type { ReactNode } from "react";

import { openSourceLabel, type Product } from "@/content/competitors";

/**
 * One option on an alternatives page. Each block names the product in its
 * own sentences and carries its own price and bot facts, so an answer
 * engine can quote the block alone without mixing up products. Prices and
 * the bot line come from src/content/competitors.ts; the page supplies the
 * judgement (intro, best for, what you give up).
 */
export function OptionBlock({
  product,
  intro,
  bestFor,
  giveUp,
}: {
  product: Product;
  intro: ReactNode;
  bestFor: ReactNode;
  giveUp: ReactNode;
}) {
  return (
    <section>
      <h2 id={product.id}>{product.name}</h2>
      <p>{intro}</p>
      <ul>
        <li>Best for: {bestFor}</li>
        <li>What you give up: {giveUp}</li>
        <li>Free plan: {product.freePlan}.</li>
        <li>Cheapest paid plan, as of December 2026: {product.cheapestPaid}.</li>
        <li>Bot in the call: {product.botNote}.</li>
        <li>Open source: {openSourceLabel(product)}.</li>
      </ul>
    </section>
  );
}
