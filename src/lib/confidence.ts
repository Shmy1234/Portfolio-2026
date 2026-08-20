/**
 * The confidence model.
 *
 * This is the whole idea of the site, so it lives here as pure functions with
 * no React in sight: the rules can be tested directly and cannot quietly
 * drift as components are rewritten around them.
 *
 * A portfolio that displays confidence and gets it wrong is worse than one
 * that never claimed to. Every rule below is enforced by a test against the
 * real content in `portfolio.ts`.
 */

export type Confidence =
  /** Measured, with an artifact behind it. */
  | "verified"
  /** An honest approximation. Usually resume-derived, never audited. */
  | "estimated"
  /** A real outcome that other people also caused. */
  | "team"
  /** Asserted, with nothing to point at. */
  | "unproven";

export const CONFIDENCE_LEVELS: Confidence[] = [
  "verified",
  "estimated",
  "team",
  "unproven",
];

/** Only `verified` survives "show me only what's proven". */
export function isProven(level: Confidence): boolean {
  return level === "verified";
}

export function isVisibleUnder(level: Confidence, provenOnly: boolean): boolean {
  return provenOnly ? isProven(level) : true;
}

/** Short marker rendered beside a value. `verified` gets none — it's the default. */
export function marker(level: Confidence): string | null {
  switch (level) {
    case "estimated":
      return "est.";
    case "team":
      return "team";
    case "unproven":
      return "unverified";
    default:
      return null;
  }
}

export interface Claimed {
  claim: Confidence;
}

export interface Ledger {
  total: number;
  verifiable: number;
}

/**
 * Counts what the page can actually stand behind. Computed from the same
 * data the page renders, so the headline number can never disagree with the
 * claims underneath it.
 */
export function countClaims(claims: readonly Claimed[]): Ledger {
  return {
    total: claims.length,
    verifiable: claims.filter((c) => isProven(c.claim)).length,
  };
}

export function ledgerSentence({ total, verifiable }: Ledger): string {
  return `${verifiable} of ${total} claims on this page are independently verifiable`;
}
