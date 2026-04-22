/**
 * The Six Laws of Karmic Bush — machine-readable form.
 *
 * Each law is a testable claim. Where the historical record contradicts a law,
 * the theory updates (see Law VI).
 *
 * Kept as plain data (no JSX, no icons) so it can be:
 *   - rendered by any UI (see `src/components/LawsOfKarmicBush.tsx`)
 *   - validated by Zod (see `src/lib/validators.ts`)
 *   - exported to docs, machine-consumed, or translated
 */

export type LawAxis = "AP" | "AS" | "RESPONSE" | "META";

export interface Law {
  /** Roman numeral identifier, stable public key. */
  n: "I" | "II" | "III" | "IV" | "V" | "VI";
  /** Short machine key (kebab-case). */
  slug: string;
  /** Human-readable title. */
  title: string;
  /** Which axis this law primarily speaks to. */
  axis: LawAxis;
  /** Plain-language statement of the law. */
  body: string;
  /** Formal / symbolic statement — intentionally terse. */
  formal: string;
}

export const laws: readonly Law[] = [
  {
    n: "I",
    slug: "structural-karma",
    title: "Law of Structural Karma",
    axis: "AP",
    body: "A civilization's distribution of trust, openness, ecological balance, and elite accountability defines its probability landscape. Outcomes are not predetermined, but the terrain tilts which futures are likely.",
    formal: "P(collapse | shock) ∝ 1 / (Trust × Openness × Ecology × Renewal)",
  },
  {
    n: "II",
    slug: "stochastic-branching",
    title: "Law of Stochastic Branching",
    axis: "AS",
    body: "Random shocks — plagues, climate swings, singular individuals, accidents of geography — select among the futures the karma-landscape made possible. They do not invent futures; they collapse possibility into one branch.",
    formal: "Branch(t+1) = sample( futures(t) | weights = karma(t) )",
  },
  {
    n: "III",
    slug: "cultural-response",
    title: "Law of Cultural Response",
    axis: "RESPONSE",
    body: "Between shock and outcome stands response. The same shock destroys a brittle civilization and renews a resilient one. Response is the leverage point where small choices alter the next karmic state.",
    formal: "Outcome = f( Karma, Shock, Response ); ∂Outcome/∂Response is largest near criticality",
  },
  {
    n: "IV",
    slug: "karmic-debt",
    title: "Law of Karmic Debt",
    axis: "AP",
    body: "Extraction without reciprocity — of labor, ecology, trust, or truth — accumulates as latent fragility. Debt does not punish on a schedule; it raises the probability that the next shock becomes a rupture.",
    formal: "Debt(t) = ∫ (extraction − reciprocity) dt ; Fragility ∝ Debt",
  },
  {
    n: "V",
    slug: "cyclical-renewal",
    title: "Law of Cyclical Renewal",
    axis: "AS",
    body: "Collapse is rarely terminal. Civilizational substrate — language, knowledge, ritual, memory — survives political form. New branches sprout from old roots, often reframing prior failures as origin myths.",
    formal: "Substrate persists across regime change; Form is contingent, Memory is karmic",
  },
  {
    n: "VI",
    slug: "falsifiability",
    title: "Law of Falsifiability",
    axis: "META",
    body: "Karmic Bush is a theory, not a faith. It predicts that high-karma-debt civilizations show elevated collapse rates after comparable shocks, and that resilient ones recover faster. Where the data contradicts, the theory updates.",
    formal: "If outcomes are independent of structural state, the karmic axis is rejected.",
  },
] as const;

/**
 * Find a law by its Roman numeral.
 * Returns `undefined` if the numeral is not one of the canonical six.
 */
export function getLaw(n: Law["n"]): Law | undefined {
  return laws.find((l) => l.n === n);
}

/**
 * Find a law by its machine-readable slug.
 */
export function getLawBySlug(slug: string): Law | undefined {
  return laws.find((l) => l.slug === slug);
}
