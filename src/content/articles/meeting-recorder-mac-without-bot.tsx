import Link from "next/link";

import { FactTable, Sources } from "@/components/article/ArticleShell";
import { SLUGS, articlePath } from "@/content/articles/registry";
import { listHead, listRows, type RowKey } from "@/content/articles/tables";
import { PRODUCTS, sourcesFor, type Product, type ProductId } from "@/content/competitors";
import { TEAMS_SOURCES } from "@/content/references";

const NEVER: ProductId[] = [
  "corder",
  "granola",
  "jamie",
  "anarlog",
  "meetily",
  "talat",
  "macwhisper",
  "bluedot",
  "hedy",
];
const OPTIONAL: ProductId[] = ["otter", "fathom", "tldv", "fireflies", "grain", "readai", "notta", "krisp"];
const COLUMNS: RowKey[] = ["bot", "transcription", "free", "paid"];

const products = (ids: ProductId[]): Product[] => ids.map((id) => PRODUCTS[id]);

export default function MeetingRecorderMacWithoutBot() {
  return (
    <>
      <h2>How do meeting recorders get the audio?</h2>
      <p>
        In one of two ways: a bot joins the call as a participant, or an app on your computer
        captures the audio you hear and the audio you speak.
      </p>
      <p>
        A bot records from inside the meeting, on the vendor&apos;s side, so it does not depend on
        your computer. An app on your Mac records the sound the Mac plays (the other people) and
        your microphone (you), so it works with any call that plays through that Mac, but only
        while that Mac is in the call.
      </p>

      <h2>What does the other side see?</h2>
      <p>
        With a bot, the participant list gets one more entry. With capture on your Mac, the
        participant list does not change.
      </p>
      <p>
        Some organizations now screen bots. In Microsoft Teams, an admin setting detects outside
        bots and, by default, holds them in the lobby until an organizer admits them; it can also
        block them outright. An app on your own Mac is not a participant, so it never reaches
        that lobby.
      </p>
      <p>
        Neither way decides whether you may record. That depends on where you and the other
        people are, so tell them you are recording where the law or courtesy calls for it.
        Without a bot there is no extra name in the call, so saying it out loud is how people
        find out.
      </p>

      <h2>Which Mac apps never use a bot?</h2>
      <p>
        Nine apps we checked only capture audio on your computer: Corder, Granola, Jamie,
        Anarlog, Meetily, Talat, MacWhisper, Bluedot and Hedy. We make Corder. Every other fact
        here comes from the vendors&apos; own pages, linked at the end, read on 3 December 2026.
        Prices are list prices as of December 2026.
      </p>
      <FactTable
        caption="Mac apps that never use a bot, checked 3 December 2026"
        head={listHead(COLUMNS)}
        rows={listRows(products(NEVER), COLUMNS)}
      />

      <h2>Which apps offer a bot and a way to record without it?</h2>
      <p>
        Eight more record without a bot as one mode, next to a bot that joins the call: Otter,
        Fathom, tl;dv, Fireflies, Grain, Read AI, Notta and Krisp.
      </p>
      <FactTable
        caption="Apps where the bot is optional, checked 3 December 2026"
        head={listHead(COLUMNS)}
        rows={listRows(products(OPTIONAL), COLUMNS)}
      />
      <p>
        Check what changes when you turn the bot off. Without it, Fireflies keeps no audio or
        video file and shows speakers as Speaker 1 and Speaker 2. tl;dv records audio only, with
        no video, screen share or chat. Grain needs the bot for video. Fathom offers recording
        without a bot as a beta, on Mac only. Notta sends the audio to Notta unless you use
        Privacy Mode on Pro.
      </p>

      <h2>What else differs between apps that skip the bot?</h2>
      <p>Mostly where transcription runs and whether the audio is kept.</p>
      <ul>
        <li>
          On your Mac: Corder (free plan), Anarlog (free plan, on supported Apple Silicon),
          Meetily, MacWhisper, Talat and Hedy (both by default), and Notta in Privacy Mode on Pro.
        </li>
        <li>
          In the cloud: Granola and Jamie, Corder on Pro and Max, and most of the apps where the
          bot is optional. Bluedot and Krisp host recordings but do not say in detail where
          transcription runs.
        </li>
        <li>
          Audio kept as a file on your Mac: Corder (with screen video), Anarlog, Meetily, and
          MacWhisper (inside its .whisper file).
        </li>
        <li>
          No audio kept: Granola saves no audio or video, and Jamie streams audio without storing
          it.
        </li>
      </ul>

      <h2>Does recording without a bot work with Zoom, Google Meet and Teams?</h2>
      <p>
        Yes, as long as the call plays through your Mac. Most of the apps above name Zoom, Google
        Meet and Microsoft Teams. Corder records anything that plays through the Mac, including
        FaceTime, Discord, Slack huddles and browser tabs. For Teams in particular, including
        meetings where bots are blocked, see{" "}
        <Link href={articlePath(SLUGS.teamsGuide)}>
          how to record and transcribe a Teams meeting on a Mac
        </Link>
        .
      </p>

      <h2>Which one should you pick?</h2>
      <p>
        Start from where you want the transcript made and whether you want the recording.
      </p>
      <ul>
        <li>Free transcription on your Mac, with the recording kept: Corder, Anarlog or Meetily.</li>
        <li>AI notes on Mac, Windows and phones, no audio kept: Granola or Jamie.</li>
        <li>Paying once instead of a subscription: Talat, or MacWhisper for files.</li>
        <li>A bot for some calls and none for others: Otter, Fathom, tl;dv or Fireflies.</li>
      </ul>
      <p>
        For closer looks, read <Link href={articlePath(SLUGS.vsGranola)}>Corder vs Granola</Link>,{" "}
        <Link href={articlePath(SLUGS.vsOtter)}>Corder vs Otter</Link> and{" "}
        <Link href={articlePath(SLUGS.vsMacWhisper)}>Corder vs MacWhisper</Link>.
      </p>

      <h2>Sources</h2>
      <Sources items={sourcesFor([...NEVER, ...OPTIONAL], [TEAMS_SOURCES.externalBots])} />
    </>
  );
}
