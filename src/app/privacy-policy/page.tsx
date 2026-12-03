import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Corder handles your audio, transcripts, and account data across the Mac app and getcorder.com. Processors, retention, GDPR rights.",
  alternates: { canonical: "/privacy-policy/" },
};

const DATA_SOURCE =
  "projects/corder-landing/src/app/privacy-policy/page.tsx";

/**
 * Privacy Policy.
 *
 * Two distinct surfaces are covered: the Corder Mac app (which records
 * audio, transcribes it on the Mac and optionally syncs text to a
 * Corder account) and the marketing site getcorder.com (which uses
 * three analytics scripts after cookie consent). The policy spells out
 * which data flows where, who the processors are, what we retain, and
 * how you exercise GDPR rights.
 *
 * 2026-12-03: Corder went free. Transcription runs on the Mac for
 * everyone; cloud transcription (Groq, Workers AI, OpenAI) and Paddle
 * stay listed only for subscriptions bought before 3 December 2026.
 */
export default function PrivacyPolicyPage() {
  return (
    <main
      data-component="PrivacyPolicyPage"
      data-source={DATA_SOURCE}
      className="legal-page"
    >
      <div className="page-container py-16 md:py-24">
        <div className="mx-auto max-w-[1080px]">
            <h1 className="install-page__heading">Privacy Policy</h1>
          <p className="install-page__sub">Last updated: 3 December 2026.</p>

          <div className="legal-body">
            <h2>Who runs Corder</h2>
            <p>
              Corder is a Mac application and the marketing site at
              getcorder.com, built and operated by a small independent
              team. Contact for any privacy question, data subject
              access request, or complaint:{" "}
              <a href="mailto:hello@getcorder.com">hello@getcorder.com</a>.
              We aim to reply within 5 business days.
            </p>

            <h2>What data, where it lives</h2>
            <p>
              Corder has two surfaces with separate data flows. The
              sections below describe each in plain language.
            </p>

            <h3>1. The Mac app</h3>
            <p>
              The macOS application records audio that plays through
              your speakers and your microphone, transcribes it on your
              Mac, and saves the recording and the transcript on your
              Mac. Corder is free. What else leaves your Mac depends on
              whether you are signed in and on your settings.
            </p>

            <h4>On your Mac, with or without an account</h4>
            <ul>
              <li>
                Recordings (audio and optional screen video), transcripts
                and the application database live on your Mac, under{" "}
                <code>~/Library/Application Support/Corder/</code>, until
                you delete them.
              </li>
              <li>
                Transcription runs on your Mac with a local Whisper model
                (OpenAI Whisper large-v3-turbo, running through WhisperKit).
                The model, about 1.5 GB, is downloaded once from Hugging
                Face on first launch. The audio is not uploaded for
                transcription.
              </li>
              <li>
                Speaker labels (who said what) are also worked out on your
                Mac.
              </li>
              <li>
                Without an account the app keeps two recordings at a time;
                delete one to record another. Without an account it
                connects only to download the model, check for updates,
                fetch news from our Cloudflare Worker, send the usage
                counts described under Diagnostics if you leave them on,
                and send a bug report when you click to send one.
              </li>
              <li>
                When Corder detects a call it keeps a few seconds of
                audio from before you press Record. That buffer
                stays on this Mac, becomes part of the recording only if
                you start one, and is discarded otherwise.
              </li>
            </ul>

            <h4>With a free account</h4>
            <ul>
              <li>
                Sync transcripts is on by default. It copies transcript
                text, speaker labels, titles, summaries, chapters and meeting
                metadata to your account in Supabase (EU region, Ireland).
                You can turn it off in Settings to stop content sync and
                sharing. Data already uploaded stays on the server until
                you delete the meeting or account. Generating titles,
                summaries or chapters does not require storing them in
                Supabase.
              </li>
              <li>
                Auto titles is on by default and can be turned off in
                Settings. It sends up to three short transcript excerpts,
                at most 900 characters each, to Google Gemini through our
                Cloudflare Worker. A short transcript may be sent whole.
                Audio is not sent to generate titles.
              </li>
              <li>
                Summaries and chapters are written by Google Gemini, through
                our Worker, from the transcript text. Audio is never sent.
                In Settings, Advanced, Summaries you can pick a local model
                served by Ollama or LM Studio on your Mac instead. The
                local option also works without an account, sends text only
                to a loopback address on your Mac, and does not fall back to
                a cloud model.
              </li>
              <li>
                Local only, in Settings, Advanced, works with or without an
                account. It blocks every cloud feature, including sync,
                titles, sharing, news and diagnostics. Only the transcription
                model download and app updates may connect. Summaries and
                chapters use your local model if you set one.
              </li>
              <li>
                Audio leaves your Mac only when you share a meeting (below),
                when a subscription bought before 3 December 2026 uses
                cloud transcription (below), or through a legacy audio
                backup option, off by default and not shown in Settings,
                which uploads recordings to Supabase when enabled.
              </li>
            </ul>

            <h4>Sharing a meeting (optional, with an account)</h4>
            <ul>
              <li>
                Nothing is shared until you click Share on a specific
                meeting. There is no automatic sharing.
              </li>
              <li>
                Share creates a private link with an unguessable address.
                Anyone you send it to can open that meeting in a browser and
                see its transcript, summary and any available audio. To make the audio
                playable in the browser, a compressed copy of it is uploaded
                to storage in your account at that moment.
              </li>
              <li>
                The link works for 30 days, then stops working. Sharing the
                same meeting again refreshes the link for another 30 days.
                The uploaded audio copy is removed by a nightly cleanup once
                the link has expired, 30 days after the last share.
              </li>
            </ul>

            <h4>Diagnostics and bug reports</h4>
            <ul>
              <li>
                Usage counts are on by default and can be switched off in
                Settings (Help improve Corder). Once a day the app sends
                counts such as recordings made and audio capture failures,
                with the app and macOS version, the Mac model, its memory
                and your account tier, to our Cloudflare Worker. They are
                tied to a random installation ID, or to a hash of your email
                when you are signed in. Meeting content (audio, transcripts,
                titles, speaker names) is never included.
              </li>
              <li>
                A bug report is sent only when you click to send one. It
                carries the end of the app log and goes to our Cloudflare
                Worker.
              </li>
            </ul>

            <h4>Updates</h4>
            <ul>
              <li>
                The app checks for new versions with Sparkle, which reads an
                update feed hosted on GitHub Pages. The check sends no
                meeting content.
              </li>
            </ul>

            <h4>Subscriptions bought before 3 December 2026</h4>
            <p>
              Corder no longer sells subscriptions. Pro and Max
              subscriptions bought before 3 December 2026 keep working as
              before until you cancel them, including cloud transcription:
            </p>
            <ul>
              <li>
                Audio chunks are uploaded from your Mac to our Cloudflare
                Worker for transcription. The Worker hands each chunk to
                Groq (running Whisper large-v3-turbo); when Groq is rate
                limited the chunk goes to Cloudflare Workers AI (the same
                model), and as a last resort to OpenAI (whisper-1). We wait
                for the transcript and discard the audio chunk immediately
                afterwards; nothing is queued or kept on our side.
              </li>
              <li>
                The finished transcript text is sent to OpenAI (gpt-4o-mini)
                once to tidy punctuation, names and terms. Only text, never
                audio.
              </li>
              <li>
                Usage is metered in hours of audio sent, counting both sides
                of a call (25 hours a month on Pro, 250 on Max). The meter is
                a running total, not a copy of the audio.
              </li>
              <li>
                Billing, tax and invoices for these subscriptions are handled
                by Paddle, our merchant of record.
              </li>
            </ul>

            <h3>2. The marketing site (getcorder.com)</h3>
            <p>
              The site is a static export hosted on GitHub Pages. After you
              accept the cookie banner it loads up to three third party
              analytics scripts. None of these see anything that happens
              inside the Mac app.
            </p>
            <ul>
              <li>
                <strong>Microsoft Clarity</strong> for heatmaps and
                session replays. Clarity does not record keystrokes;
                form inputs are masked. Data lives on Microsoft Azure
                in the United States.
              </li>
              <li>
                <strong>Plausible Analytics</strong> for aggregate
                pageview and event counts. Plausible sets no cookies and
                runs on EU servers. No personal data is collected.
              </li>
              <li>
                <strong>X (Twitter) Conversion Pixel</strong> when an
                ad campaign is live. Used for conversion attribution.
                You can opt out via X privacy settings.
              </li>
            </ul>

            <h2>Processors</h2>
            <p>
              We use the following third party services to operate
              Corder. Each is covered by the Data Processing Agreement
              that the provider publishes under its standard terms
              (for example,{" "}
              <a
                href="https://supabase.com/dpa"
                target="_blank"
                rel="noopener noreferrer"
              >
                Supabase DPA
              </a>
              ).
            </p>
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Processor</th>
                  <th>Purpose</th>
                  <th>Region</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Supabase</td>
                  <td>Accounts and sign in, Postgres database (synced transcripts, titles, summaries, chapters and metadata), storage for shared audio</td>
                  <td>EU (Ireland)</td>
                </tr>
                <tr>
                  <td>Google Cloud (Gemini API)</td>
                  <td>Titles, summaries and chapters from transcript text (with an account, unless you use a local model or Local only)</td>
                  <td>Global (Google&apos;s default region routing)</td>
                </tr>
                <tr>
                  <td>Cloudflare</td>
                  <td>DNS, CDN and Workers for our API: titles and summaries relay, share links, news, diagnostics and bug reports. For subscriptions bought before 3 December 2026 also Workers AI transcription overflow and usage metering (D1)</td>
                  <td>Global edge</td>
                </tr>
                <tr>
                  <td>Hugging Face</td>
                  <td>One time download of the transcription model</td>
                  <td>Global CDN</td>
                </tr>
                <tr>
                  <td>GitHub Pages</td>
                  <td>Static hosting for getcorder.com and the app update feed</td>
                  <td>Global edge</td>
                </tr>
                <tr>
                  <td>Resend</td>
                  <td>Transactional email (sign in links for getcorder.com, receipts, product updates you opt into)</td>
                  <td>United States</td>
                </tr>
                <tr>
                  <td>Groq</td>
                  <td>Cloud transcription, only for subscriptions bought before 3 December 2026</td>
                  <td>United States</td>
                </tr>
                <tr>
                  <td>OpenAI</td>
                  <td>Transcription fallback (whisper-1) and transcript polish (gpt-4o-mini), only for subscriptions bought before 3 December 2026</td>
                  <td>United States</td>
                </tr>
                <tr>
                  <td>Paddle</td>
                  <td>Billing, tax handling and invoicing, only for subscriptions bought before 3 December 2026. No new purchases</td>
                  <td>EU + United States</td>
                </tr>
                <tr>
                  <td>Microsoft Clarity</td>
                  <td>Heatmaps and session replays on the marketing site</td>
                  <td>United States</td>
                </tr>
                <tr>
                  <td>Plausible Analytics</td>
                  <td>Aggregate pageview and event counts</td>
                  <td>EU</td>
                </tr>
                <tr>
                  <td>X (Twitter)</td>
                  <td>Conversion pixel (when ads are live)</td>
                  <td>United States</td>
                </tr>
              </tbody>
            </table>

            <h2>Account data</h2>
            <p>
              If you create an account we store: your email address, your
              display name (which you choose, can edit anytime, and
              defaults to the first part of your email), an opaque
              internal user id, the status of any subscription bought
              before 3 December 2026, and meeting content uploaded while
              Sync transcripts is on (transcripts, titles, summaries,
              chapters, speaker labels and metadata). Shared audio and any
              recordings uploaded through the legacy backup option are
              stored separately. In the Mac app you sign in with email and
              password or with Google; on getcorder.com with Google or a
              sign in link sent to your email. We use your email for those
              links, receipts for existing subscriptions, and any product
              update emails you opt into. We do not sell, rent, or share
              this data with anyone outside the processors named above.
            </p>

            <h2>Data retention</h2>
            <ul>
              <li>
                <strong>Recordings and transcripts on your Mac:</strong>{" "}
                kept until you delete them, in Corder or in Finder.
              </li>
              <li>
                <strong>Transcripts, summaries, meeting metadata in
                Supabase:</strong> kept until you delete the meeting or
                account. Turning Sync transcripts off does not erase data
                already uploaded. Deleting a meeting removes its cloud
                rows and stored audio even with sync off. In Local only,
                the deletion is saved on your Mac and sent when you leave
                that mode with the same account signed in. Failed cloud
                deletions stay queued for retry.
              </li>
              <li>
                <strong>Audio copy uploaded when you share a meeting:
                </strong> removed when you delete the meeting, or by a
                nightly cleanup after the share link expires, 30 days after
                the last share.
              </li>
              <li>
                <strong>Audio chunks sent for cloud transcription
                (subscriptions bought before 3 December 2026):</strong>{" "}
                discarded immediately after the transcript is produced,
                at most within 48 hours.
              </li>
              <li>
                <strong>Account row, after you click Delete account:
                </strong> deletion happens from inside the Mac app
                (Profile menu, then Delete account, confirmation
                prompt) or from your account page on getcorder.com. With
                cloud access allowed, the app removes rows tied to your
                user id (meetings cascade to speakers, segments, summaries,
                recording metadata) and deletes the recording files stored
                under your user id; shared audio copies expire with their
                links. Deleting the account from the Mac app does not
                cancel a subscription bought before 3 December 2026: cancel
                it first under Manage subscription, or delete the account
                from your account page on getcorder.com, which cancels the
                subscription as well. Your email is unsubscribed from every
                list. A residual empty auth row may remain in our identity
                provider (Supabase auth.users) until a scheduled cleanup
                removes it; that row contains no personal data after the
                deletion above.
              </li>
              <li>
                <strong>Billing records (Paddle), for subscriptions bought
                before 3 December 2026:</strong> retained by Paddle for 7
                years to meet tax law in their jurisdictions.
              </li>
              <li>
                <strong>Web analytics (Clarity, Plausible, X pixel):
                </strong> Clarity 90 days, Plausible 24 months,
                X pixel 540 days per the providers&apos; defaults.
              </li>
            </ul>

            <h2>What we do not do</h2>
            <ul>
              <li>
                No selling, sharing, or licensing your audio,
                transcripts, summaries, or any derived data.
              </li>
              <li>
                No training of any AI model on your data by us. Google
                Gemini (for titles, summaries and chapters) and, for
                subscriptions bought before 3 December 2026, Groq,
                Cloudflare Workers AI and OpenAI (for transcription)
                receive only what is needed for that one job under their
                API terms, and we grant none of them any right to train
                on it.
              </li>
              <li>
                No advertising profiles built from your meetings.
              </li>
              <li>
                No third party bot is added to your calls. The other
                participants see nothing different in their attendee
                list.
              </li>
            </ul>

            <h2>Your rights under GDPR / UK GDPR / CCPA</h2>
            <p>
              You have the right to:
            </p>
            <ul>
              <li>
                <strong>Access</strong> your data. Email
                hello@getcorder.com with the subject &quot;Data export
                request&quot; and we will send you a copy in JSON within
                30 days.
              </li>
              <li>
                <strong>Correct</strong> inaccurate data. Your display
                name can be edited in <a href="/account">/account</a>;
                for anything else, email us.
              </li>
              <li>
                <strong>Delete</strong> your data (right to be
                forgotten). Open the Corder Mac app, click your
                profile in the top right corner, then Delete account, or
                use Delete account on your account page on getcorder.com.
                The app sends an account deletion request when cloud access
                is allowed. Individual meetings can also be deleted one by
                one from the Library, with cloud deletion deferred in Local
                only as described above.
              </li>
              <li>
                <strong>Port</strong> your data to another service.
                Same export request channel as Access; the export is
                JSON for the database and a folder of files for any
                synced transcripts and uploaded audio.
              </li>
              <li>
                <strong>Restrict</strong> processing or{" "}
                <strong>object</strong> to processing. Email us with
                the specific scope you want restricted.
              </li>
              <li>
                <strong>Complain</strong> to your local supervisory
                authority. For EU residents the right of complaint is
                in your country&apos;s data protection authority. For
                California residents, see your rights under the CCPA
                at oag.ca.gov.
              </li>
            </ul>

            <h2>Cookies on this website</h2>
            <p>
              Strictly necessary: none. The site does not require any
              cookie to function.
            </p>
            <p>
              Analytics, only after you accept: Microsoft Clarity sets a
              first party cookie for session continuity. Plausible sets
              no cookies. The X pixel sets a third party cookie when
              loaded. You can also block these via browser settings or a
              tracker blocker; the site still works without them.
            </p>

            <h2>Children</h2>
            <p>
              Corder is not directed at children under 16. We do not
              knowingly collect data from minors. If you believe a
              child has created an account or sent us data, email
              hello@getcorder.com and we will delete it.
            </p>

            <h2>Changes</h2>
            <p>
              We will date the next revision at the top of this page
              and note material changes. For questions, write to{" "}
              <a href="mailto:hello@getcorder.com">hello@getcorder.com</a>.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
