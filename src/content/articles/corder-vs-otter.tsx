import Link from "next/link";

import { FactTable, Sources } from "@/components/article/ArticleShell";
import { SLUGS, articlePath } from "@/content/articles/registry";
import { compareRows } from "@/content/articles/tables";
import { PRODUCTS, sourcesFor } from "@/content/competitors";

const corder = PRODUCTS.corder;
const otter = PRODUCTS.otter;

export default function CorderVsOtter() {
  return (
    <>
      <h2>Corder and Otter side by side</h2>
      <p>
        We make Corder, so read this with that in mind. The Otter facts come from Otter&apos;s
        pricing page, desktop page and blog, all read on 3 December 2026. Prices are
        list prices as of December 2026, without the Cyber Monday discount Otter showed that day.
      </p>
      <FactTable
        caption="Corder and Otter compared, checked 3 December 2026"
        head={["", "Corder", "Otter"]}
        rows={compareRows(
          [corder, otter],
          ["bot", "platforms", "transcription", "storage", "free", "paid", "openSource", "languages"],
        )}
      />
      <Sources items={sourcesFor(["corder", "otter"])} />

      <h2>Where Otter is the better choice</h2>
      <ul>
        <li>
          You want live captions during the call. Otter offers live captioning for Zoom and Google
          Meet. Corder has no live captions: you get the transcript after the call.
        </li>
        <li>
          You use more than one kind of device. Otter has apps for Mac (Intel and Apple Silicon,
          macOS 13 or later), Windows, iOS and Android, plus a web app and a Chrome extension.
          Corder runs only on Apple Silicon Macs with macOS 14.2 or later.
        </li>
        <li>
          You want a bot in some calls. The Otter notetaker joins Zoom, Microsoft Teams and Google
          Meet to write and share notes, and the desktop app covers the calls where you would
          rather not have one. Corder only records on your Mac.
        </li>
        <li>
          You work as a team. Otter has a Business plan, priced per user, that adds bulk export.
          Corder has no team workspace.
        </li>
      </ul>

      <h2>Where Corder is the better choice</h2>
      <ul>
        <li>
          You record a lot. Corder Free transcribes on your Mac with no monthly cap. Otter Basic
          gives 300 minutes a month, stops at 30 minutes per conversation and keeps your 25 most
          recent conversations, as of December 2026.
        </li>
        <li>
          You want transcription on your Mac. On the free Corder plan a local Whisper model does
          the work and the audio stays on the Mac. (If your Mac cannot run the model fast enough,
          that recording may be transcribed in the cloud instead, up to 2 hours a month, and only
          when you are signed in.) Otter transcribes in the cloud.
        </li>
        <li>
          You want the audio as your own file. Corder keeps the audio and the screen video in a
          folder on your Mac until you delete them. Otter keeps audio in your Otter workspace and
          lets you export it as mp3.
        </li>
        <li>
          You never want a bot. Otter can record without one through its desktop app; Corder has
          no bot at all, so the participant list never changes.
        </li>
        <li>
          You want to pay less. Corder Pro is $3 a month or $29 a year at the launch price, with 25
          hours of cloud transcription a month. Otter Pro is $8.33 a month billed yearly or $16.99
          monthly, as of December 2026.
        </li>
        <li>
          Your calls switch language. Corder detects 40+ languages on its own, including calls
          that switch between them. Otter lists 17 languages on its pricing page and has
          announced more as coming soon.
        </li>
        <li>
          You want code you can read. Corder is open source under GPL-3.0 and is a native Swift
          app. Otter is closed source.
        </li>
      </ul>

      <h2>Switching from Otter</h2>
      <p>
        What you can export from Otter depends on the plan. {otter.exports}. Download what you
        want to keep, both transcripts and audio, while you still have the account.
      </p>
      <p>
        Corder has no import for Otter conversations. Keep the export as your archive and record
        new calls in Corder: download the app, sign in with a free account, and let the 1.5 GB
        transcription model download once. If you used the Otter notetaker, people in your
        calls will no longer see it join, so tell them you are recording where the law or
        courtesy calls for it.
      </p>

      <h2>Does Otter join my meeting as a bot?</h2>
      <p>
        Only if you use the Otter notetaker. The Otter desktop app for Mac and Windows records
        without a bot, across Slack Huddles, Zoom, Google Meet and calls in person. Corder never
        uses a bot.
      </p>

      <h2>Is Otter free?</h2>
      <p>
        Otter Basic is free, with 300 transcription minutes a month, 30 minutes per conversation
        and mp3 and txt export, as of December 2026. Corder Free has no transcription cap on your
        Mac and needs a free account.
      </p>

      <h2>Does Corder have live captions like Otter?</h2>
      <p>
        No. Corder writes the transcript after the call, on your Mac or in the cloud on a paid
        plan. If you need captions while people are talking, Otter offers them for Zoom and
        Google Meet.
      </p>

      <h2>Does Corder work on Intel Macs or Windows?</h2>
      <p>
        No. Corder needs macOS 14.2 or later on an Apple Silicon Mac (M1 or newer), because the
        model it runs on the Mac needs the Neural Engine. Otter runs on Intel Macs and on
        Windows.
      </p>

      <h2>What else is there besides Otter and Corder?</h2>
      <p>
        Several Mac apps record without a bot, some free and open source. See{" "}
        <Link href={articlePath(SLUGS.otterAlternatives)}>Otter alternatives for Mac</Link> and{" "}
        <Link href={articlePath(SLUGS.noBotGuide)}>
          which Mac apps record and transcribe meetings without a bot
        </Link>
        .
      </p>
    </>
  );
}
