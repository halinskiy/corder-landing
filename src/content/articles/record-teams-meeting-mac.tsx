import Link from "next/link";

import { FactTable, Sources } from "@/components/article/ArticleShell";
import { SLUGS, articlePath } from "@/content/articles/registry";
import { listHead, listRows, type RowKey } from "@/content/articles/tables";
import { PRODUCTS, sourcesFor, type ProductId } from "@/content/competitors";
import { APPLE_SOURCES, TEAMS_SOURCES } from "@/content/references";

const MAC_APPS: ProductId[] = ["corder", "granola", "anarlog", "meetily", "jamie", "talat", "macwhisper"];
const MENTIONED: ProductId[] = ["otter", "fireflies", "tldv", "grain", "readai", "notta", "fathom"];
const COLUMNS: RowKey[] = ["transcription", "free", "paid"];

export default function RecordTeamsMeetingMac() {
  return (
    <>
      <h2>Can you record a Teams meeting from a Mac?</h2>
      <p>
        Yes, with the Record button in Teams, if Microsoft&apos;s conditions are met. The
        conditions on its support page are about your account and your role, not your computer:
      </p>
      <ul>
        <li>
          You are the meeting organizer or a person from the same organization. People from
          another organization or company, guests and anonymous users cannot start or stop a
          recording.
        </li>
        <li>
          You have one of the licences Microsoft lists: Office 365 Enterprise E1, E3, E5, F3, A1,
          A3 or A5, or one of the Microsoft 365 Business plans on its list. The organizer needs
          one too.
        </li>
        <li>
          Your IT admin has turned recording on. It is the Meeting recording setting in a Teams
          meeting policy, and both the organizer and the person who starts the recording need
          permission.
        </li>
        <li>
          The organizer has not turned off Copilot for the meeting. Microsoft notes that turning
          Copilot off in Teams meetings also turns off recording and transcription.
        </li>
      </ul>
      <p>
        So if you join a client&apos;s meeting from your own company&apos;s account, Microsoft
        counts you as a person from another organization, and the Record button will not work for
        you there.
      </p>

      <h2>What happens when you record in Teams?</h2>
      <p>
        Everyone is told, and the file is saved in the organizer&apos;s storage, not yours.
      </p>
      <ul>
        <li>
          When recording starts, every participant gets a notification in the Teams desktop, web
          or mobile app.
        </li>
        <li>
          Most meeting recordings go to the organizer&apos;s OneDrive; channel meetings go to the
          channel&apos;s SharePoint site. People invited to the meeting can view it. Guests and
          external attendees can view it only if it is shared with them.
        </li>
        <li>
          Your admin&apos;s settings decide when a recording expires. The owner gets an email when
          it does and has up to 90 days to recover it from the recycle bin.
        </li>
        <li>
          An admin can also require every participant to give explicit consent before they are
          recorded or transcribed.
        </li>
      </ul>

      <h2>Can Teams transcribe the meeting too?</h2>
      <p>
        Yes, if transcription is allowed for both the organizer and the person who starts it.
        Transcription is its own setting in the meeting policy and is on by default for new
        policies. The transcript is stored with the recording in OneDrive or SharePoint, with
        timestamps and speaker names.
      </p>
      <p>
        Live captions are a different feature: they appear during the meeting, and Teams does not
        save them.
      </p>

      <h2>Why are notetaker bots blocked in Teams meetings?</h2>
      <p>
        Because Teams can now detect outside bots and keep them out, and holding them in the
        lobby is the default.
      </p>
      <p>
        Microsoft says these bots may record or transcribe without participants knowing, and may
        store meeting data outside the organization&apos;s compliance boundaries. Admins pick one
        of three settings in the meeting policy:
      </p>
      <ul>
        <li>Do not detect bots: bots join like any other outside participant.</li>
        <li>
          When detected, require approval before joining (the default): detected bots wait in the
          lobby until an organizer (or a presenter, depending on the meeting settings) admits
          them, and Teams shows warnings to prevent admitting one
          by accident.
        </li>
        <li>
          Block all detected bots: detected bots cannot join, and organizers cannot admit them.
        </li>
      </ul>
      <p>
        Microsoft also notes that detection does not catch every bot. In practice, a notetaker bot
        sent to a client&apos;s meeting may sit in the lobby or never get in.
      </p>

      <h2>How do you record a Teams call on your own Mac?</h2>
      <p>
        Run a Mac app that captures system audio and your microphone while Teams plays the call.
        Nothing joins the meeting, so there is no bot to block.
      </p>
      <ol>
        <li>Install a recorder that captures system audio. The table below lists some.</li>
        <li>
          Allow it in System Settings, then Privacy &amp; Security, then Screen &amp; System Audio
          Recording. macOS lets you allow an app to record both screen and
          audio, or audio only.
        </li>
        <li>Tell the people in the meeting that you are recording.</li>
        <li>Start the recording, then join the meeting in Teams as usual.</li>
      </ol>
      <p>
        The recording goes wherever that app keeps it: a folder on your Mac for some apps, the
        vendor&apos;s cloud for others. It does not go to the organizer&apos;s OneDrive. We make
        Corder, one of the apps below. The other facts come from each vendor&apos;s own pages,
        read on 3 December 2026; prices are list prices as of December 2026.
      </p>
      <FactTable
        caption="Mac apps that record Teams calls without a bot, checked 3 December 2026"
        head={listHead(COLUMNS)}
        rows={listRows(
          MAC_APPS.map((id) => PRODUCTS[id]),
          COLUMNS,
        )}
      />
      <p>
        Otter, Fireflies, tl;dv, Grain, Read AI and Notta also have desktop apps that can record
        without their bot, and Fathom offers it as a beta on Mac. The full comparison is in{" "}
        <Link href={articlePath(SLUGS.noBotGuide)}>
          which Mac apps record and transcribe meetings without a bot
        </Link>
        .
      </p>

      <h2>Is it allowed to record a Teams meeting this way?</h2>
      <p>
        It depends on where you and the other people are, and on the rules of the company that
        runs the meeting. Microsoft&apos;s own support page says that, depending on your region,
        you may need everyone&apos;s permission before you record them.
      </p>
      <p>
        Recording on your Mac shows no notice in Teams, so tell people yourself, out loud at the
        start or in the meeting chat. A company that blocks bots may also have rules about who
        records its meetings. If the meeting belongs to a client, ask them first.
      </p>

      <h2>Which way should you choose?</h2>
      <ul>
        <li>
          Use Teams recording when you can press Record and everyone is fine with the file living
          in the organizer&apos;s OneDrive or SharePoint.
        </li>
        <li>
          Use an app on your Mac when you are a guest or from another organization, when your
          admin has not turned recording on, or when your notetaker bot is held in the lobby or
          blocked.
        </li>
      </ul>

      <h2>Sources</h2>
      <Sources
        items={sourcesFor(
          [...MAC_APPS, ...MENTIONED],
          [
            TEAMS_SOURCES.recordSupport,
            TEAMS_SOURCES.recordingPolicies,
            TEAMS_SOURCES.transcriptionPolicies,
            TEAMS_SOURCES.externalBots,
            APPLE_SOURCES.systemAudioPermission,
          ],
        )}
      />
    </>
  );
}
