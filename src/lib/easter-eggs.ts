/**
 * Hover payloads, keyed by hotspot id.
 *
 * Dev-culture in-jokes rather than image macros: a recruiter scrolling past
 * never trips one, someone who plays with the page finds all of them. The
 * 2026 material is the AI-slop backlash — "vibe coding" was Collins' 2025
 * word of the year, "slop" was Merriam-Webster's, and people started putting
 * "Vibe Code Cleanup Specialist" on LinkedIn.
 *
 * Jokes date. They live in one file so replacing them is a five-minute job.
 */

export interface EasterEgg {
  id: string;
  caption: string;
}

export const easterEggs: EasterEgg[] = [
  { id: "tests-222", caption: "green means don't touch it" },
  { id: "claim-estimated", caption: "source: trust me bro" },
  { id: "lines-changed", caption: "99 little bugs in the code" },
  { id: "langgraph", caption: "vibe code cleanup specialist" },
  {
    id: "doordash",
    caption: "it works on my machine (and the AI said it'd work everywhere else)",
  },
  { id: "drift", caption: "nobody had ever checked this number. you just did" },
  {
    id: "bash",
    caption: "the script is 400 lines and 380 of them are set -euo pipefail",
  },
  {
    id: "migration-035",
    caption: "two people, one version number, zero communication",
  },
  { id: "uncertain-door", caption: "the model said maybe, and meant it" },
  { id: "resume", caption: "yes, the dates are real" },
  { id: "rls", caption: "row-level security: trust nobody, not even yourself" },
  { id: "timezone", caption: "there are two hard problems, and this was all three" },
  { id: "csv", caption: "somebody will open this in Excel. plan accordingly" },
  { id: "refusal", caption: "the rarest feature in AI: shutting up" },
  { id: "gpa", caption: "the 0.46 went into this website" },
];

const byId = new Map(easterEggs.map((egg) => [egg.id, egg]));

export function getEgg(id: string): EasterEgg | undefined {
  return byId.get(id);
}

export const eggIds = easterEggs.map((egg) => egg.id);

/**
 * Maps a line of body copy to an egg, so hotspots attach themselves rather
 * than being hand-placed against text that later changes.
 *
 * Ordered: the first rule that matches wins, so the more specific patterns
 * are listed first.
 */
const RULES: ReadonlyArray<[RegExp, string]> = [
  [/version 035/i, "migration-035"],
  [/DoorDash/i, "doordash"],
  [/LangGraph|LangChain/i, "langgraph"],
  [/row-level security/i, "rls"],
  [/time-zone/i, "timezone"],
  [/\bCSV\b/, "csv"],
  [/Bash script/i, "bash"],
  [/no answer|refus/i, "refusal"],
];

export function eggForText(text: string): string | undefined {
  return RULES.find(([pattern]) => pattern.test(text))?.[1];
}

/** Metric values that deserve a joke, keyed by the value as rendered. */
const METRIC_EGGS: Record<string, string> = {
  "222": "tests-222",
  "14,382": "lines-changed",
  "5.96e-08": "drift",
};

export function eggForMetric(value: string): string | undefined {
  return METRIC_EGGS[value];
}

/** The joke that belongs to a specific project's result. */
const PROJECT_EGGS: Record<string, string> = {
  "sec-copilot": "refusal",
  accessigo: "uncertain-door",
};

export function eggForProject(id: string): string | undefined {
  return PROJECT_EGGS[id];
}
