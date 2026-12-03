import type { ComponentType } from "react";

import CorderVsGranola from "./corder-vs-granola";
import CorderVsMacWhisper from "./corder-vs-macwhisper";
import CorderVsOtter from "./corder-vs-otter";
import GranolaAlternatives from "./granola-alternatives";
import MeetingRecorderMacWithoutBot from "./meeting-recorder-mac-without-bot";
import OtterAlternatives from "./otter-alternatives";
import RecordTeamsMeetingMac from "./record-teams-meeting-mac";
import { SLUGS, type ArticleSlug } from "./registry";

/**
 * slug -> body component. Every slug in ARTICLES (src/content/articles/registry.ts)
 * needs an entry here, or its page 404s at build time. Typed against SLUGS so
 * a missing body is a type error, not a silent 404.
 */
const BODIES: Record<ArticleSlug, ComponentType> = {
  [SLUGS.vsGranola]: CorderVsGranola,
  [SLUGS.vsOtter]: CorderVsOtter,
  [SLUGS.vsMacWhisper]: CorderVsMacWhisper,
  [SLUGS.granolaAlternatives]: GranolaAlternatives,
  [SLUGS.otterAlternatives]: OtterAlternatives,
  [SLUGS.noBotGuide]: MeetingRecorderMacWithoutBot,
  [SLUGS.teamsGuide]: RecordTeamsMeetingMac,
};

export const ARTICLE_BODIES: Record<string, ComponentType> = BODIES;
