import Link from "next/link";
import type { Metadata } from "next";

const DATA_SOURCE = "projects/corder-landing/src/app/contact/sales/page.tsx";

export const metadata: Metadata = {
  title: "Corder is free",
  description: "Corder has no paid plans, so there is nothing to sell. Questions go through the contact page.",
  alternates: { canonical: "/contact/sales/" },
  robots: { index: false, follow: true },
};

/**
 * /contact/sales -- was the team sales form. Corder has no paid plans
 * since 3 December 2026, so the page stays only for old links: a short
 * note that points to /contact/. Out of the sitemap and unlinked.
 */
export default function SalesContactPage() {
  return (
    <main data-component="SalesContactPage" data-source={DATA_SOURCE} className="install-page install-page--note">
      <div className="page-container py-16 md:py-24">
        <div className="install-page__inner mx-auto max-w-[1080px]">
          <h1 className="install-page__heading">Corder is free</h1>
          <p className="install-page__sub install-page__sub--multi">
            There is nothing to sell. For questions, use the contact page.
          </p>

          <div className="install-page__footer-actions">
            <Link
              href="/contact/"
              className="cta-pill cta-pill--primary inline-flex h-14 w-full md:w-auto md:min-w-[260px] items-center justify-center rounded-[var(--radius-pill)] px-7 md:px-9 text-[17px] font-medium"
              data-track-event="sales_to_contact_click"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
