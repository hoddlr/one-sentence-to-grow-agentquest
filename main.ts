// main.ts — One Sentence to Grow AgentQuest.
//
// Entry for the make.fun competition
// "u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750".
// Writes a single sentence holding one growth idea for AgentQuest
// (more badge mints, more daily check-ins) to entry.txt in the
// output directory the harness provides.
//
// The sentence below is the whole entry: one idea, carried through —
// a grace day that saves a long check-in streak from one missed day,
// so holders keep checking in toward the milestone badges.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry sentence: 197 characters, inside the 1–240 gate.
// One grace day per 30 days covers a missed UTC day, so a single slip
// no longer wipes a 29-day streak and holders keep checking in to
// reach the 7-, 14- and 30-day milestone badges.
const SENTENCE =
  "Give every holder one grace day each 30 days that covers a missed UTC day, so one slip no longer wipes a 29-day streak and holders keep checking in to reach the 7-, 14- and 30-day milestone badges.";

// The harness provides the output directory through
// MAKEFUN_OUTPUT_DIR; /output is the documented default.
// Nothing is written anywhere else.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE, "utf8");
