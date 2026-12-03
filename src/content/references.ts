import type { SourceRef } from "@/content/competitors";

/**
 * Platform documentation cited by the guides: Microsoft for Teams, Apple for
 * macOS. Read on 2026-12-03. Every Teams statement on a page must trace to
 * one of these Microsoft pages; read them again before editing that page.
 */

export const TEAMS_SOURCES = {
  recordSupport: {
    label: "Microsoft Support: start, stop, and find meeting recordings in Microsoft Teams",
    url: "https://support.microsoft.com/en-us/office/record-a-meeting-in-microsoft-teams-34dfbe7f-b07d-4a27-b4c6-de62f1348c24",
  },
  recordingPolicies: {
    label: "Microsoft Learn: manage Teams recording policies for meetings and events (updated November 2026)",
    url: "https://learn.microsoft.com/en-us/microsoftteams/meeting-recording",
  },
  transcriptionPolicies: {
    label: "Microsoft Learn: manage transcription and captions for Teams meetings (updated November 2026)",
    url: "https://learn.microsoft.com/en-us/microsoftteams/meeting-transcription-captions",
  },
  externalBots: {
    label: "Microsoft Learn: manage external bots and their access to meetings (updated November 2026)",
    url: "https://learn.microsoft.com/en-us/microsoftteams/manage-external-bots",
  },
} satisfies Record<string, SourceRef>;

export const APPLE_SOURCES = {
  systemAudioPermission: {
    label: "Apple Support: control access to screen and system audio recording on Mac",
    url: "https://support.apple.com/guide/mac-help/control-access-to-screen-and-system-audio-recording-mchld6aa7d23/mac",
  },
} satisfies Record<string, SourceRef>;
