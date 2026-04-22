import { describe, it, expect } from "vitest";
import {
  clampScore,
  fragility,
  karmicProfile,
  partitionByResilience,
  sortByResilience,
} from "../scores";
import type { Civilization } from "@/data/civilizations";

const makeCiv = (overrides: Partial<Civilization>): Civilization => ({
  id: "test-civ",
  name: "Test Civilization",
  region: "Nowhere",
  eraStart: "0",
  eraEnd: "1",
  description: "A civilization used for testing. It has no historical meaning.",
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
  ...overrides,
});

describe("clampScore()", () => {
  it("returns values inside [0, 10] unchanged", () => {
    expect(clampScore(0)).toBe(0);
    expect(clampScore(5)).toBe(5);
    expect(clampScore(10)).toBe(10);
  });

  it("clamps below zero and above ten", () => {
    expect(clampScore(-3)).toBe(0);
    expect(clampScore(42)).toBe(10);
  });

  it("collapses NaN and infinities to zero", () => {
    expect(clampScore(Number.NaN)).toBe(0);
    expect(clampScore(Number.POSITIVE_INFINITY)).toBe(0);
    expect(clampScore(Number.NEGATIVE_INFINITY)).toBe(0);
  });
});

describe("karmicProfile()", () => {
  it("computes arithmetic mean exactly", () => {
    const civ = makeCiv({ trustScore: 4, opennessScore: 6, ecologyScore: 8, renewalPotential: 2 });
    const profile = karmicProfile(civ);
    expect(profile.karmicMean).toBe(5);
  });

  it("returns components clamped to [0, 10]", () => {
    const civ = makeCiv({ trustScore: -5, opennessScore: 12, ecologyScore: 3, renewalPotential: 7 });
    const { components } = karmicProfile(civ);
    expect(components.trust).toBe(0);
    expect(components.openness).toBe(10);
    expect(components.ecology).toBe(3);
    expect(components.renewal).toBe(7);
  });

  it("karmicIndex is monotone in each component", () => {
    const base = makeCiv({ trustScore: 5, opennessScore: 5, ecologyScore: 5, renewalPotential: 5 });
    const better = makeCiv({ trustScore: 6, opennessScore: 5, ecologyScore: 5, renewalPotential: 5 });
    expect(karmicProfile(better).karmicIndex).toBeGreaterThan(karmicProfile(base).karmicIndex);
  });

  it("karmicIndex is finite even when a component is zero", () => {
    const civ = makeCiv({ trustScore: 0, opennessScore: 5, ecologyScore: 5, renewalPotential: 5 });
    const profile = karmicProfile(civ);
    expect(Number.isFinite(profile.karmicIndex)).toBe(true);
    expect(profile.karmicIndex).toBeGreaterThan(0);
  });
});

describe("fragility()", () => {
  it("is in the open interval (0, 1]", () => {
    const civ = makeCiv({});
    const f = fragility(civ);
    expect(f).toBeGreaterThan(0);
    expect(f).toBeLessThanOrEqual(1);
  });

  it("is higher for low-karma than high-karma civilizations (Law I)", () => {
    const low = makeCiv({ trustScore: 1, opennessScore: 1, ecologyScore: 1, renewalPotential: 1 });
    const high = makeCiv({ trustScore: 9, opennessScore: 9, ecologyScore: 9, renewalPotential: 9 });
    expect(fragility(low)).toBeGreaterThan(fragility(high));
  });
});

describe("sortByResilience()", () => {
  it("does not mutate the input array", () => {
    const a = makeCiv({ id: "a", trustScore: 1, opennessScore: 1, ecologyScore: 1, renewalPotential: 1 });
    const b = makeCiv({ id: "b", trustScore: 9, opennessScore: 9, ecologyScore: 9, renewalPotential: 9 });
    const input = [a, b];
    sortByResilience(input);
    expect(input.map((c) => c.id)).toEqual(["a", "b"]);
  });

  it("orders least fragile first", () => {
    const fragile = makeCiv({ id: "fragile", trustScore: 1, opennessScore: 1, ecologyScore: 1, renewalPotential: 1 });
    const resilient = makeCiv({ id: "resilient", trustScore: 9, opennessScore: 9, ecologyScore: 9, renewalPotential: 9 });
    const sorted = sortByResilience([fragile, resilient]);
    expect(sorted[0]!.id).toBe("resilient");
    expect(sorted[1]!.id).toBe("fragile");
  });
});

describe("partitionByResilience()", () => {
  it("returns empty halves for an empty input", () => {
    expect(partitionByResilience([])).toEqual({ resilient: [], fragile: [] });
  });

  it("splits an even set in halves, resilient half first", () => {
    const civs = [
      makeCiv({ id: "a", trustScore: 1, opennessScore: 1, ecologyScore: 1, renewalPotential: 1 }),
      makeCiv({ id: "b", trustScore: 3, opennessScore: 3, ecologyScore: 3, renewalPotential: 3 }),
      makeCiv({ id: "c", trustScore: 7, opennessScore: 7, ecologyScore: 7, renewalPotential: 7 }),
      makeCiv({ id: "d", trustScore: 9, opennessScore: 9, ecologyScore: 9, renewalPotential: 9 }),
    ];
    const { resilient, fragile } = partitionByResilience(civs);
    expect(resilient.map((c) => c.id)).toEqual(["d", "c"]);
    expect(fragile.map((c) => c.id)).toEqual(["b", "a"]);
  });
});
