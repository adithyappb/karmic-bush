/**
 * Runtime schemas for the KarmicBush data layer.
 *
 * Every piece of the dataset — civilizations, events, patterns, laws — has a
 * Zod schema here. Tests in `src/data/__tests__/` parse the real dataset
 * through these schemas and fail the build if anything drifts.
 *
 * Design rule: infer TypeScript types from the schemas (`z.infer<>`), not the
 * other way around. That keeps runtime and compile-time guarantees aligned.
 */

import { z } from "zod";

const KEBAB_CASE = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

const kebabId = z
  .string()
  .min(2, "id must be at least 2 characters")
  .regex(KEBAB_CASE, "id must be lowercase kebab-case");

/** A 0–10 integer score, inclusive on both ends. */
const scoreValue = z
  .number()
  .int("scores must be integers")
  .min(0, "scores cannot be negative")
  .max(10, "scores cannot exceed 10");

/** Non-empty, trimmed string. */
const nonEmptyString = z.string().trim().min(1, "string cannot be empty");

/** Non-empty array of non-empty strings. */
const nonEmptyStringArray = z.array(nonEmptyString).min(1, "array cannot be empty");

export const civilizationSchema = z.object({
  id: kebabId,
  name: nonEmptyString,
  region: nonEmptyString,
  eraStart: nonEmptyString,
  eraEnd: nonEmptyString,
  description: nonEmptyString.refine((s) => s.length >= 40, {
    message: "description should be at least a sentence (40+ chars)",
  }),
  strengths: nonEmptyStringArray,
  imbalances: nonEmptyStringArray,
  randomShocks: nonEmptyStringArray,
  keyEvents: nonEmptyStringArray,
  philosophies: z.array(nonEmptyString),
  trustScore: scoreValue,
  opennessScore: scoreValue,
  ecologyScore: scoreValue,
  renewalPotential: scoreValue,
  color: nonEmptyString,
});

export type CivilizationInput = z.infer<typeof civilizationSchema>;

const reasonableInterpretation = z
  .string()
  .trim()
  .min(40, "interpretation must be at least a full sentence (40+ chars)");

export const eventNodeSchema = z.object({
  id: kebabId,
  title: nonEmptyString,
  year: nonEmptyString,
  region: nonEmptyString,
  civilizationIds: z.array(kebabId).min(1, "event must reference at least one civilization"),
  summary: nonEmptyString,
  karmicInterpretation: reasonableInterpretation,
  bushInterpretation: reasonableInterpretation,
  synthesisInterpretation: reasonableInterpretation,
  tags: z.array(nonEmptyString).min(1, "tags array cannot be empty"),
});

export type EventNodeInput = z.infer<typeof eventNodeSchema>;

export const patternSchema = z.object({
  name: nonEmptyString,
  icon: nonEmptyString,
  description: nonEmptyString.refine((s) => s.length >= 20, {
    message: "description must be at least 20 characters",
  }),
});

export type PatternInput = z.infer<typeof patternSchema>;

export const lawAxisSchema = z.enum(["AP", "AS", "RESPONSE", "META"]);

export const lawSchema = z.object({
  n: z.enum(["I", "II", "III", "IV", "V", "VI"]),
  slug: kebabId,
  title: nonEmptyString,
  axis: lawAxisSchema,
  body: nonEmptyString.refine((s) => s.length >= 60, {
    message: "law body must be at least a paragraph (60+ chars)",
  }),
  formal: nonEmptyString,
});

export type LawInput = z.infer<typeof lawSchema>;

/**
 * Whole-dataset validation. Parses the three data arrays and then enforces
 * cross-array invariants (unique ids, event → civilization references).
 *
 * Throws on first violation; returns the typed data on success.
 */
export function validateDataset(input: {
  civilizations: unknown;
  events: unknown;
  patterns: unknown;
}): {
  civilizations: CivilizationInput[];
  events: EventNodeInput[];
  patterns: PatternInput[];
} {
  const civilizations = z.array(civilizationSchema).parse(input.civilizations);
  const events = z.array(eventNodeSchema).parse(input.events);
  const patterns = z.array(patternSchema).parse(input.patterns);

  assertUniqueIds(civilizations, "civilization");
  assertUniqueIds(events, "event");
  assertUniqueNames(patterns);
  assertEventReferences(events, civilizations);

  return { civilizations, events, patterns };
}

function assertUniqueIds<T extends { id: string }>(items: T[], kind: string): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) {
      throw new Error(`Duplicate ${kind} id: "${item.id}"`);
    }
    seen.add(item.id);
  }
}

function assertUniqueNames(items: PatternInput[]): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.name)) {
      throw new Error(`Duplicate pattern name: "${item.name}"`);
    }
    seen.add(item.name);
  }
}

function assertEventReferences(events: EventNodeInput[], civilizations: CivilizationInput[]): void {
  const civIds = new Set(civilizations.map((c) => c.id));
  for (const event of events) {
    for (const ref of event.civilizationIds) {
      if (!civIds.has(ref)) {
        throw new Error(
          `Event "${event.id}" references missing civilization "${ref}". ` +
            `Add the civilization to src/data/civilizations.ts or fix the reference.`,
        );
      }
    }
  }
}
