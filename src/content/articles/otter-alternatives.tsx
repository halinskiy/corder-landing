import Link from "next/link";

import { FactTable, Sources } from "@/components/article/ArticleShell";
import { OptionBlock } from "@/content/articles/OptionBlock";
import { SLUGS, articlePath } from "@/content/articles/registry";
import { listHead, listRows, type RowKey } from "@/content/articles/tables";
import { PRODUCTS, sourcesFor, type ProductId } from "@/content/competitors";

const { otter, anarlog, corder, fathom, fireflies, granola, macwhisper, meetily, notta } = PRODUCTS;

const IDS: ProductId[] = [
  "otter",
  "anarlog",
  "corder",
  "fathom",
  "fireflies",
  "granola",
  "macwhisper",
  "meetily",
  "notta",
];
const COLUMNS: RowKey[] = ["botShort", "transcription", "free", "paid", "openSource"];

export default function OtterAlternatives() {
  return (
    <>
      <h2>What Otter does well</h2>
      <p>
        Otter does several jobs. Its notetaker joins Zoom, Microsoft Teams and Google Meet,
        and its desktop app for Mac and Windows records without a bot. It shows live captions in
        Zoom and Google Meet, identifies speakers by name, writes summaries with action items, and
        runs on Intel and Apple Silicon Macs (macOS 13 or later), Windows, iOS, Android, the web
        and a Chrome extension.
      </p>
      <p>
        The reasons a Mac user looks elsewhere are specific. The free Basic plan gives 300 minutes
        a month, stops at 30 minutes per conversation and keeps your 25 most recent conversations.
        Transcription runs in the cloud. Pro costs $8.33 a month billed yearly or $16.99 monthly,
        as of December 2026.
      </p>

      <h2>Otter alternatives at a glance</h2>
      <p>
        We make Corder, and it is one of the eight options below. They are listed alphabetically,
        not ranked. Every fact comes from each vendor&apos;s own pages, linked under the table and
        read on 3 December 2026. Prices are list prices as of December 2026.
      </p>
      <FactTable
        caption="Otter and eight alternatives for Mac, checked 3 December 2026"
        head={listHead(COLUMNS)}
        rows={listRows([otter, anarlog, corder, fathom, fireflies, granola, macwhisper, meetily, notta], COLUMNS)}
      />
      <Sources items={sourcesFor(IDS)} />

      <OptionBlock
        product={anarlog}
        intro={
          <>
            Anarlog, formerly Char and before that Hyprnote, is an open source notetaker that
            transcribes on your device for free and never uses a bot. Recordings are local files.
          </>
        }
        bestFor="Otter users who want unlimited free transcription on their own computer and are happy with notes rather than a shared cloud workspace."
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
        bestFor="Mac users who hit the Otter free plan limits and want unlimited free transcription on the Mac, with the audio kept as a file."
        giveUp="there are no live captions, no Windows, Intel or phone app, and no team workspace. Corder is a young product from one maker."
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
        bestFor="Otter users who like a cloud service and want a free plan without a minute cap."
        giveUp="transcription runs in the cloud, recording without a bot is a beta and only on Mac, and some AI features are limited on the free plan."
      />

      <OptionBlock
        product={fireflies}
        intro={
          <>
            Fireflies is a cloud notetaker whose bot joins calls by default. Its desktop app and
            Chrome extension can record without the bot.
          </>
        }
        bestFor="teams that are happy with a bot in most calls and want unlimited transcription of bot meetings on the free plan."
        giveUp="without the bot no audio or video file is saved and speakers show as Speaker 1 and Speaker 2. Free storage is 400 minutes per team, and the FAQ calls English the main supported language."
      />

      <OptionBlock
        product={granola}
        intro={
          <>
            Granola never uses a bot: its desktop app uses your computer audio and turns the call
            into AI notes. Transcription runs in the cloud, and no audio or video is saved.
          </>
        }
        bestFor="people who want AI notes without a bot on Mac, Windows and phones, with shared folders and a team plan."
        giveUp="there is no recording to play back, the free plan shows only the last 30 days of notes, and transcription happens in the cloud."
      />

      <OptionBlock
        product={macwhisper}
        intro={
          <>
            MacWhisper transcribes recorded files on your Mac and can also record meetings. System
            audio recording and real time meeting transcription are listed under Pro.
          </>
        }
        bestFor="people whose audio is mostly files, who want subtitle exports such as SRT and VTT, and who would rather pay once."
        giveUp="it is built around files rather than calls, and speaker labels and summaries are Pro features, with summaries running through your own AI keys."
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
        bestFor="Otter users who want a free open source recorder that runs entirely on their own computer."
        giveUp="speaker identification is a Pro feature, the free edition exports by copying only, and the Mac build is for Apple Silicon."
      />

      <OptionBlock
        product={notta}
        intro={
          <>
            Notta is a cloud transcription service with a bot, a desktop app that records without
            one, and a Privacy Mode on Pro that transcribes on your computer and works offline.
          </>
        }
        bestFor="people who want a cloud service like Otter with the option to transcribe some recordings on their own computer."
        giveUp="the free plan stops at 3 minutes per conversation, Privacy Mode needs Pro, and the Windows desktop app is in beta."
      />

      <h2>How to choose an Otter alternative</h2>
      <ul>
        <li>
          Live captions during the call: stay with Otter, which shows them in Zoom and Google
          Meet. Corder has none.
        </li>
        <li>
          Unlimited free transcription on your Mac, never a bot: Corder, Anarlog or Meetily.
        </li>
        <li>A cloud service with no minute cap on the free plan: Fathom.</li>
        <li>A bot in most calls and unlimited bot transcription for free: Fireflies.</li>
        <li>AI notes without a bot on Mac, Windows and phones: Granola.</li>
        <li>Mostly files, paid for once: MacWhisper.</li>
        <li>A cloud service with an offline mode for some recordings: Notta Pro.</li>
      </ul>
      <p>
        Without a bot, the participant list does not change, so tell people you are recording
        where the law or courtesy calls for it. For the two products side by side, read{" "}
        <Link href={articlePath(SLUGS.vsOtter)}>Corder vs Otter</Link>.
      </p>
    </>
  );
}
