import Link from "next/link";

import { FactTable, Sources } from "@/components/article/ArticleShell";
import { SLUGS, articlePath } from "@/content/articles/registry";
import { compareRows } from "@/content/articles/tables";
import { PRODUCTS, sourcesFor } from "@/content/competitors";

const corder = PRODUCTS.corder;
const macwhisper = PRODUCTS.macwhisper;

export default function CorderVsMacWhisper() {
  return (
    <>
      <h2>Corder and MacWhisper side by side</h2>
      <p>
        We make Corder, so read this with that in mind. The MacWhisper facts come from its
        product page on Gumroad, read on 3 December 2026. That page showed a Black Friday code on
        the day; the prices below are list prices as of December 2026.
      </p>
      <FactTable
        caption="Corder and MacWhisper compared, checked 3 December 2026"
        head={["", "Corder", "MacWhisper"]}
        rows={compareRows(
          [corder, macwhisper],
          ["bot", "platforms", "transcription", "storage", "speakers", "free", "paid", "openSource", "languages"],
        )}
      />
      <Sources items={sourcesFor(["corder", "macwhisper"])} />

      <h2>Where MacWhisper is the better choice</h2>
      <ul>
        <li>
          Most of your audio is files. Transcribing recorded files is the main job of MacWhisper,
          and it does it on your Mac.
        </li>
        <li>
          You need subtitles or documents. MacWhisper exports {macwhisper.exports}. Corder
          exports the transcript as Markdown or JSON.
        </li>
        <li>
          You would rather pay once. MacWhisper Pro is €69, paid once, with no subscription, as of
          December 2026. Licences get cheaper in bulk (from €59 each for 5), and journalists,
          students and nonprofits get 25% off.
        </li>
        <li>
          You use an Intel Mac or an iPhone. MacWhisper runs on macOS 14 or later on M series
          Macs and also works on Intel, and there is a separate iPhone and iPad app. Corder needs
          an Apple Silicon Mac and has no phone app.
        </li>
        <li>
          You want a choice of engines. MacWhisper supports Parakeet models as well as Whisper,
          plus Qwen3 ASR on macOS 26, and Pro can send audio to cloud services such as OpenAI, ElevenLabs,
          Deepgram, Groq and Gladia when you choose to.
        </li>
        <li>
          You want summaries without a connection. MacWhisper Pro can summarize through a local
          model in Ollama as well as through cloud keys. Corder summaries need a connection.
        </li>
      </ul>

      <h2>Where Corder is the better choice</h2>
      <ul>
        <li>
          Most of your audio is calls. Corder records your microphone and the system audio as two
          separate tracks and labels speakers on the free plan. On the MacWhisper page, system
          audio recording, real time meeting transcription with speaker recognition, and speaker
          diarization are all listed under Pro.
        </li>
        <li>
          You want summaries without setting anything up. Corder writes summaries and chapters on
          every plan, including Free, with no API key of your own. MacWhisper summaries are a Pro
          feature that runs through your own AI keys.
        </li>
        <li>
          You want the screen as well. Corder captures screen video next to the audio, and can
          catch a meeting on its own when it starts. (MacWhisper also lists automatic recording of
          meetings in Zoom, Teams, Webex and other apps.)
        </li>
        <li>
          You want code you can read. Corder is open source under GPL-3.0. MacWhisper is closed
          source.
        </li>
        <li>
          You want calls on the free plan. Corder Free records and transcribes meetings on your
          Mac with no cap. Pro, at $3 a month or $29 a year (launch price), adds cloud
          transcription, transcript polish and priority support.
        </li>
      </ul>

      <h2>Switching from MacWhisper</h2>
      <p>
        You may not need to switch. MacWhisper keeps each transcription as a .whisper file that
        holds the original audio and your edits, and exports to the formats listed above, so
        your file work stays where it is.
      </p>
      <p>
        Corder has no import for .whisper files. If you keep MacWhisper for files, Corder can take
        the calls: download it, sign in with a free account, and let the 1.5 GB transcription
        model download once.
      </p>

      <h2>Can MacWhisper record meetings?</h2>
      <p>
        Yes. Its product page lists automatic recording of meetings in Zoom, Teams, Webex, Skype,
        Chime, Discord and more. System audio recording and real time meeting transcription with
        speaker recognition sit in the Pro list, so check what the free version records before
        you rely on it for calls.
      </p>

      <h2>Does MacWhisper use a bot?</h2>
      <p>
        No. MacWhisper records your microphone or system audio on the Mac, and so does Corder.
        Neither adds anyone to the call, so tell people you are recording where the law or
        courtesy calls for it.
      </p>

      <h2>Is MacWhisper a subscription?</h2>
      <p>
        No. MacWhisper Pro is a single payment of €69 on Gumroad, as of December 2026, and there
        is a free version. Corder is free, with optional Pro and Max plans billed monthly or
        yearly for cloud transcription.
      </p>

      <h2>Which one keeps everything on my Mac?</h2>
      <p>
        Both can transcribe entirely on the Mac. MacWhisper sends audio to a cloud service only
        if you pick one in Pro. Corder Free transcribes on the Mac, while Pro and Max transcribe in
        the cloud, and titles, summaries and sharing in Corder need a connection.
      </p>

      <h2>Can Corder export subtitles?</h2>
      <p>
        No. Corder exports the transcript as Markdown or JSON, plus the audio and the screen
        video. For SRT or VTT subtitles, MacWhisper is the tool. For other apps that record calls,
        see{" "}
        <Link href={articlePath(SLUGS.noBotGuide)}>
          which Mac apps record and transcribe meetings without a bot
        </Link>
        .
      </p>
    </>
  );
}
