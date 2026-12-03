"use client";

import { useEffect, useRef } from "react";
import { copy } from "@/content/copy";

const DATA_SOURCE = "projects/corder-landing/src/components/sections/Features.tsx";

/**
 * Section 5  ----  Features.
 *
 * 6-cell hairline-bordered grid, 3 cols at lg, 2 at sm, 1 at base.
 * Each cell shows one ink cartoon scene that tells the feature as a small
 * story (who does what, and what comes out of it), readable without the
 * heading. Scenes were generated with one recurring cast (2026-12-03) and
 * live in `public/features/<scene>.webp` (800x480, transparent) with a
 * separate square crop `<scene>-mobile.webp` (240x240) for the 88px
 * thumbnail on phones. `visualHint` in copy.json picks the scene.
 *
 * Motion: each scene grows into place once when it first scrolls into
 * view, then rests. Reduced motion shows it static.
 */
export function Features() {
  const { features } = copy;
  const gridRef = useRef<HTMLDivElement>(null);
  useSceneReveal(gridRef);

  return (
    <section
      id="features"
      data-component="Features"
      data-source={DATA_SOURCE}
      data-tokens="color-text,color-text-muted,color-border,color-accent,font-serif,font-mono"
      className="relative w-full overflow-hidden"
    >
      <div aria-hidden className="section-blob section-blob--features" />
      <div className="page-container py-8 md:py-[52px]">
        <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2
              className="section-heading"
              data-component="FeaturesHeading"
              data-source={DATA_SOURCE}
              data-tokens="display-md,font-serif,lh-display,ls-display,color-text"
            >
              {features.heading}
            </h2>
          </div>
        </div>

        <div ref={gridRef} className="mt-12 features-grid md:mt-16">
          {features.cells.map((cell) => (
            <FeatureCell key={cell.heading} cell={cell} />
          ))}
        </div>
      </div>
    </section>
  );
}

type FeatureCellData = (typeof copy)["features"]["cells"][number];

function FeatureCell({ cell }: { cell: FeatureCellData }) {
  return (
    <article
      className="feature-cell"
      data-component="FeatureCell"
      data-source={DATA_SOURCE}
      data-tokens="font-serif,font-mono,color-text,color-text-muted,color-accent,color-border,color-surface"
    >
      {/* Wrap heading + body so the mobile row layout (visual left,
       *  text right) can flex them together as one column. Desktop
       *  layout (text top, visual bottom) is unaffected -- the wrap
       *  is a transparent passthrough there. */}
      <div className="feature-cell__text">
        <h3 className="feature-cell__heading">{cell.heading}</h3>
        <p className="feature-cell__body">{cell.body}</p>
      </div>
      <FeatureVisual cell={cell} />
    </article>
  );
}

const SCENES: Record<string, { file: string; alt: string }> = {
  "mini-timeline-fragment": {
    file: "timeline",
    alt: "A cursor clicks a colored tick and the speaker in that color pops out of the laptop, talking.",
  },
  "screen-video-frame": {
    file: "screen",
    alt: "A colleague points at a chart. The same chart plays back as video next to the transcript.",
  },
  "popover-widget": {
    file: "menubar",
    alt: "A woman hurries in with coffee and clicks the record dot in the Mac menu bar as the call starts.",
  },
  "drag-out-gesture": {
    file: "drag",
    alt: "A strip of transcript lines is dragged straight into a notes window.",
  },
  "no-bot-grid": {
    file: "nobot",
    alt: "Two people laugh on a video call while a notetaker robot waits outside the door.",
  },
  "language-mock": {
    file: "languages",
    alt: "Three coworkers speak English, Ukrainian and Japanese, and their words land on one transcript.",
  },
};

function FeatureVisual({ cell }: { cell: FeatureCellData }) {
  const scene = SCENES[cell.visualHint];
  if (!scene) return null;
  return (
    <div className="feature-cell__visual feature-cell__visual--scene">
      <picture className="feature-scene">
        <source
          media="(max-width: 639px)"
          srcSet={`/features/${scene.file}-mobile.webp`}
          width={240}
          height={240}
        />
        <img
          src={`/features/${scene.file}.webp`}
          width={800}
          height={480}
          loading="lazy"
          decoding="async"
          alt={scene.alt}
        />
      </picture>
    </div>
  );
}

/** Grow each scene into place once, the first time it scrolls into view. */
function useSceneReveal(gridRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !("IntersectionObserver" in window) || !Element.prototype.animate) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          target.querySelector(".feature-scene")?.animate(
            [{ transform: "scale(0.9)" }, { transform: "scale(1)" }],
            { duration: 640, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
          );
        }
      },
    );
    grid.querySelectorAll(".feature-cell__visual--scene").forEach((slot) => observer.observe(slot));
    return () => observer.disconnect();
  }, [gridRef]);
}
