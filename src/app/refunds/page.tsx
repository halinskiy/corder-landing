import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Refunds for Corder Pro and Max subscriptions bought before 3 December 2026. Corder itself is free.",
  alternates: { canonical: "/refunds/" },
};

const DATA_SOURCE = "projects/corder-landing/src/app/refunds/page.tsx";

/**
 * Refund Policy.
 *
 * Required by Paddle for KYB verification as a distinct URL -- cannot be
 * folded into Terms. Since 2026-12-03 Corder is free and sells nothing;
 * the policy stays for Pro and Max subscriptions bought before that
 * date. Same `.legal-page` shell as /terms/ and /privacy-policy/.
 */
export default function RefundsPage() {
  return (
    <main
      data-component="RefundsPage"
      data-source={DATA_SOURCE}
      className="legal-page"
    >
      <div className="page-container py-16 md:py-24">
        <div className="mx-auto max-w-[1080px]">
            <h1 className="install-page__heading">Refund Policy</h1>
          <p className="install-page__sub">Last updated: 3 December 2026.</p>

          <div className="legal-body">
            <p>
              Corder is free and we no longer sell subscriptions. This
              policy covers Pro and Max subscriptions bought before 3
              December 2026, which keep working until you cancel them.
            </p>

            <h2>Full refund within 14 days</h2>
            <p>
              For monthly and annual Pro and Max subscriptions, you can
              request a full refund within <strong>14 days</strong> of your
              purchase. We will not ask you why, and we will not try to
              talk you out of it.
            </p>

            <h2>How to request a refund</h2>
            <p>
              Email us at{" "}
              <a href="mailto:hello@getcorder.com">
                <strong>hello@getcorder.com</strong>
              </a>{" "}
              from the address you used at purchase and ask for a refund.
              We approve it and Paddle, our merchant of record, returns the
              money to your original card. We respond within one business
              day.
            </p>

            <h2>Processing time</h2>
            <p>
              Once approved, refunds are issued by Paddle (our merchant of
              record) and typically appear on your statement within{" "}
              <strong>5 to 10 business days</strong>, depending on your bank
              or card issuer. The refund is returned to the original
              payment method in the original currency charged.
            </p>

            <h2>After 14 days</h2>
            <p>
              After the 14 day window, monthly subscriptions can be
              cancelled at any time from your{" "}
              <a href="/account/">account page</a>. You keep your
              subscription until the end of the current billing period
              and are not billed again.
            </p>
            <p>
              Annual subscriptions bought more than 14 days ago cannot be
              refunded for the rest of the term, but cancelling stops the
              next renewal.
            </p>

            <h2>Corder itself</h2>
            <p>
              Corder costs nothing, so there is nothing to refund. You can
              stop using it at any time without contacting us.
            </p>

            <h2>Questions</h2>
            <p>
              For anything not covered here, email{" "}
              <a href="mailto:hello@getcorder.com">
                <strong>hello@getcorder.com</strong>
              </a>
              . We read every message.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
