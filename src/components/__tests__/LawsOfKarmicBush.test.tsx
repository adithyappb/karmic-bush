import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LawsOfKarmicBush from "../LawsOfKarmicBush";
import { laws } from "@/data/laws";

describe("<LawsOfKarmicBush />", () => {
  it("renders a heading for every law", () => {
    render(<LawsOfKarmicBush />);
    for (const law of laws) {
      expect(screen.getByRole("heading", { name: law.title })).toBeInTheDocument();
    }
  });

  it("labels the laws list for screen readers", () => {
    render(<LawsOfKarmicBush />);
    expect(screen.getByRole("list", { name: /six laws of karmic bush/i })).toBeInTheDocument();
  });

  it("renders each law's formal statement verbatim", () => {
    render(<LawsOfKarmicBush />);
    for (const law of laws) {
      expect(screen.getByText(law.formal)).toBeInTheDocument();
    }
  });
});
