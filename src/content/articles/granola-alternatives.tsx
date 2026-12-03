import Link from "next/link";

import { FactTable, Sources } from "@/components/article/ArticleShell";
import { OptionBlock } from "@/content/articles/OptionBlock";
import { SLUGS, articlePath } from "@/content/articles/registry";
import { listHead, listRows, type RowKey } from "@/content/articles/tables";
import { PRODUCTS, sourcesFor, type ProductId } from "@/content/competitors";

const { granola, anarlog, corder, fathom, jamie, krisp, meetily, talat } = PRODUCTS;

const IDS: ProductId[] = ["granola", "anarlog", "corder", "fathom", "jamie", "krisp", "meetily", "talat"];
const COLUMNS: RowKey[] = ["botShort", "transcription", "free", "paid", "openSource"];

export default function GranolaAlternatives() {
  return (
    <>
      <h2>What Granola does well</h2>
      <p>
        Granola has announced a $125M Series C at a $1.5B valuation. Its desktop app uses your
        computer audio, so no bot joins the call. It has apps for macOS, Windows, iOS, Android and Apple Watch, AI notes and
        chat on the free plan, shared folders and templates, and speaker names taken from Google
        Meet, Zoom and Teams. It transcribes 31 languages on desktop.
      </p>
      <p>
        The reasons to look elsewhere are specific. Granola transcribes in the cloud. It does not
        save audio or video, and old transcripts cannot be transcribed again. The free plan shows
        notes from the last 30 days and locks older ones until you upgrade. Business costs $14 per
        user a month, as of December 2026, and the code is closed.
      </p>

      <h2>Granola alternatives at a glance</h2>
      <p>
        We make Corder, and it is one of the seven options below. The others are listed
        alphabetically, not ranked. Every fact comes from each vendor&apos;s own pages, linked
        under the table and read on 3 December 2026. Prices are list prices as of December 2026.
      </p>
      <FactTable
        caption="Granola and seven alternatives for Mac, checked 3 December 2026"
        head={listHead(COLUMNS)}
        rows={listRows([granola, anarlog, corder, fathom, jamie, krisp, meetily, talat], COLUMNS)}
      />
      <Sources items={sourcesFor(IDS)} />

      <OptionBlock
        product={anarlog}
        intro={
          <>
            Anarlog, formerly Char and before that Hyprnote, is an open source notetaker that
            transcribes on your device for free and never uses a bot. Notes and transcripts sit in
            a local database and recordings are local files.
          </>
        }
        bestFor="people who want notes like Granola with unlimited free transcription on their own computer, on Mac now and Windows or Linux in beta."
        giveUp="free transcription on the device needs a supported Apple Silicon Mac (or your own API keys), and better speaker identification is a Pro feature."
      />

      <OptionBlock
        product={corder}
        intro={
          <>
            Corder is a Mac app that records your microphone and the system audio as two tracks,
            transcribes on your Mac for free and never uses a bot. It keeps the audio, the
            transcript and the screen video in a folder on your Mac. We make it.
          </>
        }
        bestFor="Mac users who want unlimited free transcription on the Mac, the original audio and screen video kept as files, and open source code (GPL-3.0)."
        giveUp="it runs only on Apple Silicon Macs with macOS 14.2 or later, with no Windows or phone app, no live captions and no team workspace. It is a young product from one maker."
      />

      <OptionBlock
        product={fathom}
        intro={
          <>
            Fathom is a cloud notetaker with unlimited recordings and transcriptions on its free
            plan. It can join as a bot or record without one; recording without a bot is a beta on
            Mac.
          </>
        }
        bestFor="people who want a large free cloud plan with call summaries, clips and search, and do not mind a bot on some calls."
        giveUp="transcription runs in the cloud, recording without a bot is still a beta and only on Mac, and some AI features are limited on the free plan."
      />

      <OptionBlock
        product={jamie}
        intro={
          <>
            Jamie never uses a bot: it runs on your device and transcribes in the cloud, with
            storage and processing in the EEA, Switzerland and the UK. Audio is streamed, not
            stored.
          </>
        }
        bestFor="people who want AI notes like Granola, processed in Europe, on Mac, Windows or iPhone."
        giveUp="the free plan covers 10 AI notes a month and meetings up to 30 minutes, transcription happens in the cloud, and no audio is kept."
      />

      <OptionBlock
        product={krisp}
        intro={
          <>
            Krisp makes noise cancellation that runs on your device, and an AI note taker that
            records without a bot by default. Its plan table also lists recording with a bot.
          </>
        }
        bestFor="people who already use Krisp on macOS, Windows, iOS or Android and want notes from the same app."
        giveUp="there is no free plan on the pricing page, only a 7 day trial, and Krisp does not clearly state where transcription runs."
      />

      <OptionBlock
        product={meetily}
        intro={
          <>
            Meetily is an open source recorder (MIT core) that transcribes on your device with
            Whisper or Parakeet and never uses a bot. The free Community Edition runs on Apple
            Silicon Macs, Windows and Linux.
          </>
        }
        bestFor="people who want a free open source recorder that runs entirely on their own computer, including on Windows or Linux."
        giveUp="speaker identification is a Pro feature, the free edition exports by copying only, and the Mac build is for Apple Silicon."
      />

      <OptionBlock
        product={talat}
        intro={
          <>
            Talat records two audio streams on your computer with no bot, transcribes on the
            device by default and keeps everything in a local database. It runs on Mac and
            Windows, with iPhone and Apple Watch apps.
          </>
        }
        bestFor="people who want local transcription and would rather pay once: a lifetime licence costs $189 as of December 2026."
        giveUp="free use ends after 10 hours of recording, the Mac app needs macOS 15 or later on Apple Silicon, and we found no public source code."
      />

      <h2>How to choose a Granola alternative</h2>
      <ul>
        <li>
          Free, open source and on your own computer: Anarlog or Meetily (both MIT, also on
          Windows and Linux), or Corder (GPL-3.0, Mac only).
        </li>
        <li>Keep the audio and screen video as files on a Mac: Corder.</li>
        <li>Pay once instead of a subscription: Talat.</li>
        <li>Notes processed in Europe: Jamie.</li>
        <li>A large free cloud plan, with a bot on some calls: Fathom.</li>
        <li>
          Apps on Windows and phones with AI notes and shared folders: Granola itself covers
          that.
        </li>
      </ul>
      <p>
        Every app on this page records without changing the participant list, at least in one
        mode. Tell people you are recording where the law or courtesy calls for it. For a closer
        look at the two Mac apps, read{" "}
        <Link href={articlePath(SLUGS.vsGranola)}>Corder vs Granola</Link>. For every Mac app
        that records without a bot, see{" "}
        <Link href={articlePath(SLUGS.noBotGuide)}>
          which Mac apps record and transcribe meetings without a bot
        </Link>
        .
      </p>
    </>
  );
}
