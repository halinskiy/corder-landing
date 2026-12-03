import Link from "next/link";

import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms of use for Corder, the free macOS meeting recorder, in plain language.",
  alternates: { canonical: "/terms/" },
};

const DATA_SOURCE = "projects/corder-landing/src/app/terms/page.tsx";

/**
 * Terms of Use. Updated 2026-12-03: Corder is free, no new purchases;
 * Pro and Max subscriptions bought before that date continue until
 * cancelled.
 *
 * Plain-language draft. The maker will replace this with the canonical
 * legal copy; in the meantime the link from the footer goes to a real
 * page rather than a 404.
 */
export default function TermsPage() {
  return (
    <main
      data-component="TermsPage"
      data-source={DATA_SOURCE}
      className="legal-page"
    >
      <div className="page-container py-16 md:py-24">
        <div className="mx-auto max-w-[1080px]">
            <h1 className="install-page__heading">Terms</h1>
          <p className="install-page__sub">
            Last updated: 3 December 2026.
          </p>

          <div className="legal-body">
            <h2>The deal</h2>
            <p>
              You install Corder on your Mac. The app records audio that
              plays through your speakers and your microphone and
              transcribes it on your Mac with a local Whisper model.
              Recordings and transcripts are stored on your Mac. With an
              account, transcripts also sync to your Corder account unless
              you turn sync off, and titles, summaries and chapters are
              made from the transcript text, as described in the{" "}
              <Link href="/privacy-policy/">Privacy Policy</Link>.
            </p>

            <h2>Corder is free</h2>
            <p>
              Corder is free for everyone and there is nothing to buy.
              Without an account the app keeps up to two recordings at a
              time; a free account removes that limit. We no longer sell
              Pro or Max subscriptions.
            </p>

            <h2>Subscriptions bought before 3 December 2026</h2>
            <p>
              A Pro or Max subscription bought before 3 December 2026 keeps
              working as before, cloud transcription included, until you
              cancel it. It stays billed monthly or yearly through Paddle,
              our merchant of record. You can cancel at any time from your{" "}
              <Link href="/account/">account page</Link>; cancellation
              takes effect at the end of the current billing period. New
              subscriptions cannot be bought.
            </p>

            <h2>You are responsible for disclosure</h2>
            <p>
              Some jurisdictions require all parties to a conversation to
              consent before recording. Corder does not handle disclosure
              on your behalf. Telling the other side you are recording
              where local law requires it is your responsibility.
            </p>

            <h2>No warranty</h2>
            <p>
              Corder is provided as is. Transcription accuracy depends on
              the Whisper model and on audio quality. We do not warrant any
              specific level of accuracy and we are not liable for damage
              caused by transcription errors.
            </p>

            <h2>Account and sign in</h2>
            <p>
              You can use Corder without an account by downloading the Mac
              app and recording locally. An account is free and optional:
              it removes the two recording limit and adds titles,
              summaries, chapters, sync and share links. On getcorder.com
              you sign in with Google or with a link sent to your email;
              those links expire 15 minutes after they are generated. In
              the Mac app you can also sign in with an email and password.
              Refer to our{" "}
              <Link href="/privacy-policy/">Privacy Policy</Link> for how
              account data is stored and when it is removed.
            </p>

            <h2>Refunds</h2>
            <p>
              Refunds for subscriptions bought before 3 December 2026
              follow the <Link href="/refunds/">Refund Policy</Link>. If a
              charge looks wrong, write to{" "}
              <a href="mailto:hello@getcorder.com">hello@getcorder.com</a> within
              14 days of the charge and we will sort it out.
            </p>

            <h2>Changes</h2>
            <p>
              We will date the next revision at the top of this page.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
