import { describe, it, expect } from "vitest";
import { getLaw, getLawBySlug, laws } from "../laws";
import { lawSchema } from "@/lib/validators";

describe("laws dataset", () => {
  it("exposes exactly six laws", () => {
    expect(laws).toHaveLength(6);
  });

  it("uses canonical Roman numerals I–VI in order", () => {
    expect(laws.map((l) => l.n)).toEqual(["I", "II", "III", "IV", "V", "VI"]);
  });

  it("all slugs are unique and kebab-case", () => {
    const slugs = laws.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/);
    }
  });

  it("covers both AP and AS axes at least once", () => {
    const axes = new Set(laws.map((l) => l.axis));
    expect(axes.has("AP")).toBe(true);
    expect(axes.has("AS")).toBe(true);
  });

  it("every law passes the Zod schema", () => {
    for (const law of laws) {
      expect(() => lawSchema.parse(law)).not.toThrow();
    }
  });

  it("getLaw() retrieves by numeral", () => {
    expect(getLaw("I")?.slug).toBe("structural-karma");
    expect(getLaw("VI")?.slug).toBe("falsifiability");
  });

  it("getLawBySlug() retrieves by slug", () => {
    expect(getLawBySlug("karmic-debt")?.n).toBe("IV");
    expect(getLawBySlug("not-a-law")).toBeUndefined();
  });
});
