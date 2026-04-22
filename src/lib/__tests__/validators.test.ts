import { describe, it, expect } from "vitest";
import {
  civilizationSchema,
  eventNodeSchema,
  lawSchema,
  patternSchema,
  validateDataset,
} from "../validators";

const validCiv = {
  id: "test-civ",
  name: "Test Civilization",
  region: "Nowhere",
  eraStart: "0",
  eraEnd: "1",
  description: "A civilization whose only purpose is to exercise the schema.",
  strengths: ["resilience"],
  imbalances: ["none"],
  randomShocks: ["noise"],
  keyEvents: ["spawn"],
  philosophies: [],
  trustScore: 5,
  opennessScore: 5,
  ecologyScore: 5,
  renewalPotential: 5,
  color: "kb-gold",
};

const validEvent = {
  id: "test-event",
  title: "Test Event",
  year: "2026 CE",
  region: "Cyberspace",
  civilizationIds: ["test-civ"],
  summary: "A short neutral summary.",
  karmicInterpretation:
    "A karmic reading that is long enough to not trip the 40-character minimum requirement.",
  bushInterpretation:
    "A bush reading that is similarly long so the dual-lens rule is respected in tests.",
  synthesisInterpretation:
    "The synthesis reading, again comfortably above the minimum character bound.",
  tags: ["test"],
};

const validLaw = {
  n: "I" as const,
  slug: "structural-karma",
  title: "Law of Structural Karma",
  axis: "AP" as const,
  body: "A civilization's distribution of trust, openness, ecology, and elite accountability defines its probability landscape.",
  formal: "P(collapse | shock) ∝ 1 / (Trust × Openness × Ecology × Renewal)",
};

describe("civilizationSchema", () => {
  it("accepts a valid civilization", () => {
    expect(() => civilizationSchema.parse(validCiv)).not.toThrow();
  });

  it("rejects non-kebab-case ids", () => {
    expect(() => civilizationSchema.parse({ ...validCiv, id: "Test_Civ" })).toThrow();
    expect(() => civilizationSchema.parse({ ...validCiv, id: "TestCiv" })).toThrow();
  });

  it("rejects scores outside [0, 10]", () => {
    expect(() => civilizationSchema.parse({ ...validCiv, trustScore: -1 })).toThrow();
    expect(() => civilizationSchema.parse({ ...validCiv, trustScore: 11 })).toThrow();
    expect(() => civilizationSchema.parse({ ...validCiv, opennessScore: 1.5 })).toThrow();
  });

  it("requires a non-trivial description", () => {
    expect(() => civilizationSchema.parse({ ...validCiv, description: "short" })).toThrow();
  });

  it("requires at least one strength, imbalance, shock, and event", () => {
    expect(() => civilizationSchema.parse({ ...validCiv, strengths: [] })).toThrow();
    expect(() => civilizationSchema.parse({ ...validCiv, imbalances: [] })).toThrow();
    expect(() => civilizationSchema.parse({ ...validCiv, randomShocks: [] })).toThrow();
    expect(() => civilizationSchema.parse({ ...validCiv, keyEvents: [] })).toThrow();
  });

  it("allows an empty philosophies array", () => {
    expect(() => civilizationSchema.parse({ ...validCiv, philosophies: [] })).not.toThrow();
  });
});

describe("eventNodeSchema", () => {
  it("accepts a valid event", () => {
    expect(() => eventNodeSchema.parse(validEvent)).not.toThrow();
  });

  it("requires three interpretations of reasonable length", () => {
    expect(() =>
      eventNodeSchema.parse({ ...validEvent, karmicInterpretation: "too short" }),
    ).toThrow();
    expect(() =>
      eventNodeSchema.parse({ ...validEvent, bushInterpretation: "too short" }),
    ).toThrow();
    expect(() =>
      eventNodeSchema.parse({ ...validEvent, synthesisInterpretation: "too short" }),
    ).toThrow();
  });

  it("requires at least one civilizationId", () => {
    expect(() => eventNodeSchema.parse({ ...validEvent, civilizationIds: [] })).toThrow();
  });

  it("requires at least one tag", () => {
    expect(() => eventNodeSchema.parse({ ...validEvent, tags: [] })).toThrow();
  });
});

describe("patternSchema", () => {
  it("accepts a valid pattern", () => {
    expect(() =>
      patternSchema.parse({
        name: "Elite Capture",
        icon: "👑",
        description: "Ruling classes hoard resources.",
      }),
    ).not.toThrow();
  });

  it("rejects descriptions that are too short", () => {
    expect(() =>
      patternSchema.parse({ name: "x", icon: "👑", description: "tiny" }),
    ).toThrow();
  });
});

describe("lawSchema", () => {
  it("accepts a valid law", () => {
    expect(() => lawSchema.parse(validLaw)).not.toThrow();
  });

  it("rejects unknown roman numerals", () => {
    expect(() => lawSchema.parse({ ...validLaw, n: "VII" })).toThrow();
  });

  it("rejects unknown axes", () => {
    expect(() => lawSchema.parse({ ...validLaw, axis: "CHAOS" })).toThrow();
  });
});

describe("validateDataset()", () => {
  it("accepts a minimally valid dataset", () => {
    expect(() =>
      validateDataset({
        civilizations: [validCiv],
        events: [validEvent],
        patterns: [{ name: "Test", icon: "x", description: "This is a testing pattern." }],
      }),
    ).not.toThrow();
  });

  it("rejects duplicate civilization ids", () => {
    expect(() =>
      validateDataset({
        civilizations: [validCiv, { ...validCiv }],
        events: [],
        patterns: [],
      }),
    ).toThrow(/Duplicate civilization id/);
  });

  it("rejects events referencing missing civilizations", () => {
    expect(() =>
      validateDataset({
        civilizations: [validCiv],
        events: [{ ...validEvent, civilizationIds: ["does-not-exist"] }],
        patterns: [],
      }),
    ).toThrow(/references missing civilization/);
  });

  it("rejects duplicate pattern names", () => {
    expect(() =>
      validateDataset({
        civilizations: [validCiv],
        events: [],
        patterns: [
          { name: "Same", icon: "x", description: "This is a testing pattern." },
          { name: "Same", icon: "y", description: "This is another test pattern." },
        ],
      }),
    ).toThrow(/Duplicate pattern name/);
  });
});
