"use client";

import { useEffect, useRef } from "react";
import { copy } from "@/content/copy";

const DATA_SOURCE =
  "projects/corder-landing/src/components/sections/YoursPrivacy.tsx";

/**
 * Section — "Your meetings stay yours".
 *
 * Three trust cards, each opened by a round ink medallion drawn in the
 * same cartoon style as the Features scenes (2026-12-03): a hand filing a
 * recording on the Mac, a robot inside a no-entry sign, a hand locking a
 * recording. Files live in `public/privacy/<name>.webp` (240x240,
 * transparent) and serve both the 120px desktop slot and the 64px phone
 * slot. `icon` in copy.json picks the medallion.
 *
 * Motion: each medallion grows into place once when it first scrolls into
 * view, then rests. Reduced motion shows it static.
 */
const MEDALLIONS: Record<string, string> = {
  lock: "local",
  "user-x": "nobot",
  "eye-off": "private",
};

export function YoursPrivacy() {
  const { yoursPrivacy } = copy;
  const gridRef = useRef<HTMLDivElement>(null);
  useMedallionReveal(gridRef);

  return (
    <section
      id="privacy"
      data-component="YoursPrivacy"
      data-source={DATA_SOURCE}
      data-tokens="color-text,color-text-muted,color-border,color-accent,radius-window,font-serif,font-sans"
      className="relative w-full"
    >
      <div className="page-container py-10 md:py-[64px]">
        {/* Header */}
        <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <h2
              className="section-heading"
              data-component="YoursPrivacyHeading"
              data-source={DATA_SOURCE}
              data-tokens="display-md,font-serif,lh-display,ls-display,color-text"
            >
              {yoursPrivacy.heading}
            </h2>
            <p
              className="section-subhead"
              data-component="YoursPrivacySubhead"
              data-source={DATA_SOURCE}
              data-tokens="body-lg,lh-body,color-text-muted,font-sans"
            >
              {yoursPrivacy.subhead}
            </p>
          </div>
        </div>

        {/* Three cards */}
        <div ref={gridRef} className="yours-privacy-grid mt-10 md:mt-14">
          {yoursPrivacy.cards.map((card) => {
            const file = MEDALLIONS[card.icon] ?? "local";
            return (
              <article
                key={card.heading}
                className="yours-privacy-card"
                data-component="YoursPrivacyCard"
                data-source={DATA_SOURCE}
                data-tokens="color-bg,color-text,color-border,color-accent,radius-window,font-serif,font-sans"
              >
                {/* Decorative: the heading next to it says the same. */}
                <div className="yours-privacy-blob-wrap" aria-hidden>
                  <img
                    className="yours-privacy-medallion"
                    src={`/privacy/${file}.webp`}
                    width={240}
                    height={240}
                    loading="lazy"
                    decoding="async"
                    alt=""
                  />
                </div>
                {/* Text wrap so the mobile flex-row layout can keep
                 *  heading + body stacked as one column on the right
                 *  of the medallion. Desktop layout (text below the
                 *  medallion) is unaffected. */}
                <div className="yours-privacy-card__text">
                  <h3 className="yours-privacy-card__heading">
                    {card.heading}
                  </h3>
                  <p className="yours-privacy-card__body">{card.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Grow each medallion into place once, the first time it scrolls into view. */
function useMedallionReveal(gridRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !("IntersectionObserver" in window) || !Element.prototype.animate) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.documentElement.dataset.motion === "off") return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.animate(
          [{ transform: "scale(0.86)" }, { transform: "scale(1)" }],
          { duration: 640, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
        );
      }
    });
    grid.querySelectorAll(".yours-privacy-medallion").forEach((img) => observer.observe(img));
    return () => observer.disconnect();
  }, [gridRef]);
}
