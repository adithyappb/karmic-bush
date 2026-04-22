import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CivilizationCard from "../CivilizationCard";
import { civilizations } from "@/data/civilizations";

describe("<CivilizationCard />", () => {
  const civ = civilizations[0]!;

  it("renders the civilization name as a heading", () => {
    render(<CivilizationCard civilization={civ} />);
    expect(screen.getByRole("heading", { name: civ.name })).toBeInTheDocument();
  });

  it("surfaces era and region", () => {
    render(<CivilizationCard civilization={civ} />);
    // The card renders `${region} · ${eraStart} – ${eraEnd}` in a single node.
    // Use a predicate so we do not have to escape regex metacharacters from the data.
    const matcher = (content: string) =>
      content.includes(civ.region) &&
      content.includes(civ.eraStart) &&
      content.includes(civ.eraEnd);
    expect(screen.getByText(matcher)).toBeInTheDocument();
  });

  it("renders every strength, imbalance, shock, and philosophy", () => {
    render(<CivilizationCard civilization={civ} />);
    for (const label of [
      ...civ.strengths,
      ...civ.imbalances,
      ...civ.randomShocks,
      ...civ.philosophies,
    ]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });

  it("renders all four karmic scores", () => {
    render(<CivilizationCard civilization={civ} />);
    expect(screen.getByText("Trust")).toBeInTheDocument();
    expect(screen.getByText("Openness")).toBeInTheDocument();
    expect(screen.getByText("Ecology")).toBeInTheDocument();
    expect(screen.getByText("Renewal")).toBeInTheDocument();
  });
});
