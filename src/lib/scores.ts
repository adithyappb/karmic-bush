/**
 * Pure, testable utilities over karmic scores.
 *
 * These live outside React so they can be tested, reused in documentation,
 * and exported for downstream dataset consumers. No side effects, no DOM,
 * no hidden state.
 */

import type { Civilization } from "@/data/civilizations";

export interface KarmicProfile {
  /**
   * Geometric mean of the four karmic axes. Lower values indicate higher
   * fragility under equivalent shocks (see Law I).
   */
  karmicIndex: number;
  /**
   * Arithmetic mean of the four karmic axes (0–10). Useful for sorting /
   * quick visualisations where the geometric sensitivity is not desired.
   */
  karmicMean: number;
  /** Individual component scores, clamped into [0, 10]. */
  components: {
    trust: number;
    openness: number;
    ecology: number;
    renewal: number;
  };
}

const MIN_SCORE = 0;
const MAX_SCORE = 10;

/**
 * Clamp a value into the canonical 0–10 range. Non-finite numbers collapse to 0
 * so the pipeline never propagates NaNs.
 */
export function clampScore(value: number): number {
  if (!Number.isFinite(value)) return MIN_SCORE;
  return Math.min(MAX_SCORE, Math.max(MIN_SCORE, value));
}

/**
 * Compute a full karmic profile for a civilization. Scores are clamped for
 * safety even though the schema validates them — defensive arithmetic is cheap.
 */
export function karmicProfile(c: Civilization): KarmicProfile {
  const trust = clampScore(c.trustScore);
  const openness = clampScore(c.opennessScore);
  const ecology = clampScore(c.ecologyScore);
  const renewal = clampScore(c.renewalPotential);

  const karmicMean = (trust + openness + ecology + renewal) / 4;

  // Geometric mean with a tiny epsilon so zero components don't annihilate
  // the entire index — they just pull it hard toward zero, which matches the
  // intended semantics of Law I (fragility ∝ 1 / karmic product).
  const epsilon = 0.0001;
  const karmicIndex = Math.pow(
    (trust + epsilon) * (openness + epsilon) * (ecology + epsilon) * (renewal + epsilon),
    1 / 4,
  );

  return {
    karmicIndex,
    karmicMean,
    components: { trust, openness, ecology, renewal },
  };
}

/**
 * Estimate fragility under an equivalent shock as a monotone function of
 * karmic index. Returns a number in (0, 1]: higher means more fragile.
 *
 * This is a heuristic for visualisation, not a calibrated model. Law VI
 * reminds us it should update as data accumulates.
 */
export function fragility(c: Civilization): number {
  const { karmicIndex } = karmicProfile(c);
  // Map karmicIndex ∈ [0, 10] → fragility ∈ (0, 1] via 1 / (1 + k).
  return 1 / (1 + karmicIndex);
}

/**
 * Sort civilizations by resilience (least fragile first). Stable and pure.
 */
export function sortByResilience(civs: readonly Civilization[]): Civilization[] {
  return [...civs].sort((a, b) => fragility(a) - fragility(b));
}

/**
 * Partition civilizations into high- and low-resilience halves relative to
 * the median of the provided set. Useful for comparison visualisations.
 */
export function partitionByResilience(civs: readonly Civilization[]): {
  resilient: Civilization[];
  fragile: Civilization[];
} {
  if (civs.length === 0) return { resilient: [], fragile: [] };
  const sorted = sortByResilience(civs);
  const mid = Math.ceil(sorted.length / 2);
  return {
    resilient: sorted.slice(0, mid),
    fragile: sorted.slice(mid),
  };
}
