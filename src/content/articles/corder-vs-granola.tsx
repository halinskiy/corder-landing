import Link from "next/link";

import { FactTable, Sources } from "@/components/article/ArticleShell";
import { SLUGS, articlePath } from "@/content/articles/registry";
import { compareRows } from "@/content/articles/tables";
import { PRODUCTS, sourcesFor } from "@/content/competitors";

const corder = PRODUCTS.corder;
const granola = PRODUCTS.granola;

export default function CorderVsGranola() {
  return (
    <>
      <h2>Corder and Granola side by side</h2>
      <p>
        We make Corder, so read this with that in mind. Every fact about Granola below comes from
        Granola&apos;s own pricing page, help center, docs and blog, linked under the table and
        read on 3 December 2026. Prices are list prices as of December 2026.
      </p>
      <FactTable
        caption="Corder and Granola compared, checked 3 December 2026"
        head={["", "Corder", "Granola"]}
        rows={compareRows(
          [corder, granola],
          ["bot", "platforms", "transcription", "storage", "free", "paid", "openSource", "languages"],
        )}
      />
      <Sources items={sourcesFor(["corder", "granola", "anarlog", "meetily"])} />

      <h2>Where Granola is the better choice</h2>
      <ul>
        <li>
          You work on more than a Mac. Granola has apps for macOS, Windows, iOS, Android and Apple
          Watch. Corder runs only on Apple Silicon Macs with macOS 14.2 or later and has no phone
          app. (The Granola phone app cannot capture audio from meeting apps, so calls still need
          the desktop app.)
        </li>
        <li>
          You work as a team. Shared folders are on the free Granola plan, Business costs $14 per
          user a month as of December 2026, and Enterprise adds single sign on for workspaces of 50
          seats or more. Corder has no team workspace.
        </li>
        <li>
          You want integrations. Paid Granola plans connect to Notion, Zapier and HubSpot, and
          Granola offers MCP access to your notes. Corder lets you drag a transcript out into
          Notion.
        </li>
        <li>
          You would rather not keep audio at all. Granola does not record or save audio or video,
          so there is no audio file to look after. Corder keeps the audio on your Mac until you
          delete it.
        </li>
        <li>
          You want a larger company behind the app. Granola has announced a $125M Series C at a
          $1.5B valuation. Corder is a young product made by one person.
        </li>
      </ul>

      <h2>Where Corder is the better choice</h2>
      <ul>
        <li>
          You want to keep the recording. Corder keeps the original audio and the screen video in
          ~/Library/Application Support/Corder/ until you delete them, and exports the transcript
          as Markdown or JSON. Granola saves no audio, and its help center says old transcripts
          cannot be transcribed again.
        </li>
        <li>
          You want transcription to run on your Mac. On the free Corder plan a local Whisper model
          does the work and the audio stays on the Mac. (If your Mac cannot run the model fast
          enough, that recording may be transcribed in the cloud instead, up to 2 hours a month,
          and only when you are signed in.) Granola streams audio to its transcription provider in
          real time.
        </li>
        <li>
          You want a free plan without a history window. Corder Free has no cap on transcription
          and keeps every recording until you delete it. The free Granola plan shows notes from
          the last 30 days and locks older ones until you upgrade, though CSV export still works
          for them.
        </li>
        <li>
          You want to pay less. Corder Pro is $3 a month or $29 a year at the launch price, with 25
          hours of cloud transcription a month. Granola Business is $14 per user a month, as of
          December 2026.
        </li>
        <li>
          You want code you can read. Corder is open source under GPL-3.0 and is written in Swift
          as a native Mac app. Granola is closed source.
        </li>
      </ul>
      <p>
        One thing both apps do the same way: they keep your microphone apart from the system
        audio. Granola labels the two streams Me and Them when it has no participant names to use.
        Corder records them as two tracks, which is how it tells you apart from everyone else.
      </p>

      <h2>Switching from Granola</h2>
      <p>
        Granola exports a CSV file of your note titles, summaries and transcripts and sends it to
        you by email. Granola says the export still works on the free plan after notes older than
        30 days are locked. There is no audio to export, because Granola never saved any.
      </p>
      <p>
        Corder has no import for Granola notes. Keep the CSV as your archive and record new
        meetings in Corder from the next call: download the app, sign in with a free account, and
        let the 1.5 GB transcription model download once.
      </p>

      <h2>Does Granola use a bot?</h2>
      <p>
        No. The Granola desktop app uses your computer audio, so no bot joins the call, which is
        also how Corder works. With either app the participant list does not change, so tell
        people you are recording where the law or courtesy calls for it.
      </p>

      <h2>Is Corder free like Granola?</h2>
      <p>
        Yes, but the free plans are different. Corder Free transcribes on your Mac without a cap
        and needs a free account; titles, summaries and sharing need a connection. Granola Basic
        is free with AI notes and chat, and shows your last 30 days of notes.
      </p>

      <h2>Does Granola keep a recording of my meeting?</h2>
      <p>
        No. Granola sends the audio to its transcription provider as you talk and does not save
        audio or video; the transcript and notes stay in your Granola account. Corder keeps the
        audio, the transcript and the screen video in a folder on your Mac.
      </p>

      <h2>Is there a free or open source alternative to Granola?</h2>
      <p>
        Yes. Three apps never use a bot and transcribe on your own computer for free: Corder
        (GPL-3.0), Anarlog, formerly Char and Hyprnote (MIT for the community app), and Meetily
        (MIT core). Anarlog and Meetily also run on Windows and Linux, with Anarlog&apos;s builds
        for those in beta. The full list is in{" "}
        <Link href={articlePath(SLUGS.granolaAlternatives)}>Granola alternatives for Mac</Link>.
      </p>

      <h2>Does Corder run on Windows or iPhone?</h2>
      <p>
        No. Corder needs macOS 14.2 or later on an Apple Silicon Mac (M1 or newer). There is no
        Windows, Intel or phone version, so if you need those, Granola is the better fit.
      </p>
    </>
  );
}
