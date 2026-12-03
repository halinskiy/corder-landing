import type { Metadata } from "next";

import { AppleIcon } from "@/components/icons/AppleIcon";

const DATA_SOURCE = "projects/corder-landing/src/app/checkout/page.tsx";

export const metadata: Metadata = {
  title: "Corder is free",
  description: "Corder has no paid plans. Download it for your Mac and start recording.",
  alternates: { canonical: "/checkout/" },
  robots: { index: false, follow: false },
};

/**
 * /checkout -- kept only because older Mac app builds still open it
 * (and /thanks, which renders this same page). Corder has no paid plans
 * since 3 December 2026, so there is nothing to check out: a short note
 * and the Download button. Query strings (?tier=, ?billing=, ?_ptxn=)
 * are ignored. Same .install-page shell as /contact.
 */
export default function CheckoutPage() {
  return (
    <main data-component="FreeNotePage" data-source={DATA_SOURCE} className="install-page install-page--note">
      <div className="page-container py-16 md:py-24">
        <div className="install-page__inner mx-auto max-w-[1080px]">
          <h1 className="install-page__heading">Corder is free</h1>
          <p className="install-page__sub install-page__sub--multi">
            There is nothing to buy. Download the app and start recording.
          </p>

          <div className="install-page__footer-actions">
            <a
              href="/install/"
              className="cta-pill cta-pill--primary inline-flex h-14 w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 text-[17px] font-medium md:w-auto md:min-w-[260px] md:px-9"
              data-track-event="cta_download_click"
              data-track-source="free_note"
            >
              <AppleIcon size={28} />
              Download for Mac
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
