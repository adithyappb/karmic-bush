import { describe, it, expect } from "vitest";
import { civilizations, eventNodes, events, patterns } from "../civilizations";
import { validateDataset } from "@/lib/validators";

describe("civilizations dataset", () => {
  it("has at least 21 civilizations (the advertised baseline)", () => {
    expect(civilizations.length).toBeGreaterThanOrEqual(21);
  });

  it("all civilization ids are unique", () => {
    const ids = civilizations.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("all scores are integers in [0, 10]", () => {
    for (const c of civilizations) {
      for (const score of [c.trustScore, c.opennessScore, c.ecologyScore, c.renewalPotential]) {
        expect(Number.isInteger(score)).toBe(true);
        expect(score).toBeGreaterThanOrEqual(0);
        expect(score).toBeLessThanOrEqual(10);
      }
    }
  });

  it("each civilization has non-empty strengths, imbalances, and shocks", () => {
    for (const c of civilizations) {
      expect(c.strengths.length).toBeGreaterThan(0);
      expect(c.imbalances.length).toBeGreaterThan(0);
      expect(c.randomShocks.length).toBeGreaterThan(0);
      expect(c.keyEvents.length).toBeGreaterThan(0);
    }
  });
});

describe("events dataset", () => {
  it("exposes `events` as an alias of `eventNodes`", () => {
    expect(events).toBe(eventNodes);
  });

  it("all event ids are unique", () => {
    const ids = events.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every event references only existing civilizations", () => {
    const civIds = new Set(civilizations.map((c) => c.id));
    for (const event of events) {
      for (const ref of event.civilizationIds) {
        expect(civIds.has(ref)).toBe(true);
      }
    }
  });

  it("every event carries the three mandatory interpretations (AP / AS / synthesis)", () => {
    for (const event of events) {
      expect(event.karmicInterpretation.trim().length).toBeGreaterThan(20);
      expect(event.bushInterpretation.trim().length).toBeGreaterThan(20);
      expect(event.synthesisInterpretation.trim().length).toBeGreaterThan(20);
    }
  });

  it("AP and AS readings are roughly balanced in length (within ~3x ratio)", () => {
    for (const event of events) {
      const karmicLength = event.karmicInterpretation.length;
      const bushLength = event.bushInterpretation.length;
      const ratio = karmicLength / bushLength;
      expect(
        ratio,
        `Dual-lens length imbalance on event "${event.id}": karmic=${karmicLength}, bush=${bushLength}`,
      ).toBeGreaterThan(1 / 3);
      expect(ratio).toBeLessThan(3);
    }
  });

  it("every event has at least one tag", () => {
    for (const event of events) {
      expect(event.tags.length).toBeGreaterThan(0);
    }
  });
});

describe("patterns dataset", () => {
  it("has at least one pattern", () => {
    expect(patterns.length).toBeGreaterThan(0);
  });

  it("all pattern names are unique", () => {
    const names = patterns.map((p) => p.name);
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("dataset-wide schema validation", () => {
  it("the entire dataset parses through validateDataset() without throwing", () => {
    expect(() =>
      validateDataset({ civilizations, events, patterns }),
    ).not.toThrow();
  });
});
