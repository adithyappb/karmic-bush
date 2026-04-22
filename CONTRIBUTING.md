# Contributing to KarmicBush

Thank you for considering a contribution. KarmicBush is a public, collaborative atlas of civilizational intelligence — a probabilistic grammar for reading history through two orthogonal lenses:

- **AP — the Axis of Purpose** (karmic theory: causality, consequence, structural karma)
- **AS — the Axis of Surprise** (bush / random theory: contingency, branching, chance)

This document explains *how* to contribute and the *spirit* in which contributions are welcomed.

> *Whatever your skill, whatever your background — if you read history and see a pattern worth sharing, or a mistake worth correcting, there is a place for you here.*

---

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Ways to Contribute](#ways-to-contribute)
3. [Project Architecture](#project-architecture)
4. [Local Development](#local-development)
5. [Editorial Standards](#editorial-standards)
6. [Dual-Lens Rule (AP / AS / Synthesis)](#dual-lens-rule-ap--as--synthesis)
7. [Data Contribution Guide](#data-contribution-guide)
8. [Code Contribution Guide](#code-contribution-guide)
9. [Testing Guide](#testing-guide)
10. [Branch, Commit, and PR Conventions](#branch-commit-and-pr-conventions)
11. [Pull Request Process](#pull-request-process)
12. [Review Criteria](#review-criteria)
13. [Style Guide](#style-guide)
14. [Accessibility](#accessibility)
15. [Performance Budget](#performance-budget)
16. [Security & Reporting Vulnerabilities](#security--reporting-vulnerabilities)
17. [Governance](#governance)
18. [Licensing of Contributions](#licensing-of-contributions)
19. [Recognition](#recognition)

---

## Code of Conduct

We follow the [Contributor Covenant](./CODE_OF_CONDUCT.md). KarmicBush studies civilizations across all eras and cultures — that responsibility extends to how we treat each other in the project. **Be rigorous, be generous, be specific.**

Short version:

- Assume good faith. Assume your collaborators have read more than you on *something*.
- Critique ideas, not people. Steelman before you disagree.
- No proselytizing — neither for a religion, nor for its absence.
- No ethno-nationalism, no civilizational supremacy, no revisionist apologia.
- Accept that you will be wrong sometimes. So will the maintainers. So will the data.

Violations should be reported privately per the steps in [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

---

## Ways to Contribute

You don't need to write code to make this project better.

### Data & history
- **Add a civilization** to `src/data/civilizations.ts`.
- **Add or revise an event** with three interpretations: karmic (AP), bush (AS), synthesis.
- **Refine the Knowledge Flow Map** in `src/components/KnowledgeFlowMap.tsx` — language families, scientific lineages, religion diffusion, technology trees.
- **Correct historical inaccuracies** — wrong dates, wrong locations, contested claims presented as fact.
- **Decolonize the dataset** — propose perspectives outside the Western canon. We actively want indigenous, African, Asian, Pacific, and pre-modern non-imperial voices.

### Interpretation & theory
- **Write dual-lens readings** of underexplored events.
- **Falsify a Law** — find historical data that contradicts one of the [Six Laws of Karmic Bush](./README.md#the-six-laws-of-karmic-bush). Strong critique strengthens the theory.
- **Identify new patterns** for the Pattern Engine.
- **Propose refinements** to the scoring rubric (`trustScore`, `opennessScore`, `ecologyScore`, `renewalPotential`).

### Code
- **New visualizations** — religion flow maps, trade routes, climate-civilization correlations, collapse cascade simulations.
- **Performance** — canvas optimizations, bundle size, accessibility.
- **Accessibility (a11y)** — keyboard nav, screen reader labels, reduced-motion support.
- **Internationalization (i18n)** — the project should eventually be readable in many languages.
- **Refactoring** — reduce coupling, split oversized components, extract reusable hooks.
- **Tests** — every bug fix should come with a regression test; every new feature with a smoke test.

### Design
- Iconography, typography refinement, dark/light theme variants, motion design, illustrations for essays.

### Documentation
- Tutorials, explainer essays in `docs/`, illustrated guides for non-technical contributors, translation of existing docs.

Not sure where to start? Look for issues labeled [`good first issue`](https://github.com/karmicbush/karmicbush/labels/good%20first%20issue) or [`help wanted`](https://github.com/karmicbush/karmicbush/labels/help%20wanted).

---

## Project Architecture

```
src/
  components/              React UI components (mostly presentational)
    ui/                    shadcn/ui primitives
    APASSection.tsx        Introduces the two axes (AP / AS)
    FlowMap.tsx            History flow map
    KnowledgeFlowMap.tsx   Knowledge / language / tech evolution
    LawsOfKarmicBush.tsx   The Six Laws
    DualLensSection.tsx    AP / AS / synthesis viewer
    CivilizationExplorer.tsx
    ...
  data/
    civilizations.ts       PRIMARY DATASET — civilizations, events, patterns
    worldMap.ts            Simplified GeoJSON polygons for the map base
    laws.ts                The Six Laws in machine-readable form
    __tests__/             Data integrity tests
  hooks/
    use-mobile.tsx
    use-toast.ts
  lib/
    utils.ts               cn() and tiny helpers
    validators.ts          Zod schemas for civilizations, events, laws
    scores.ts              Pure functions over karmic scores
  pages/
    Index.tsx              Single-page composition
    NotFound.tsx
  test/
    setup.ts               Vitest setup: jest-dom, matchMedia shim
  index.css                Design tokens, semantic colors, utilities
e2e/
  home.spec.ts             Playwright smoke tests
.github/
  workflows/ci.yml         CI pipeline
  ISSUE_TEMPLATE/          Structured issue templates
  PULL_REQUEST_TEMPLATE.md
```

**Stack:** React 18 · Vite · TypeScript (strict) · Tailwind CSS · Framer Motion · HTML5 Canvas · shadcn/ui · Zod · Vitest · Playwright.

**Design system:** all colors live as HSL CSS variables in `src/index.css`. **Never hardcode colors in components** — use semantic tokens (`text-primary`, `bg-accent`, …).

---

## Local Development

**Prerequisites**

- Node 20+ (LTS)
- `npm`, `bun`, or `pnpm` — any of the three works

**Setup**

```bash
git clone https://github.com/karmicbush/karmicbush.git
cd karmicbush
npm install              # or: bun install / pnpm install
npm run dev              # http://localhost:8080
```

**Scripts**

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | ESLint |
| `npm run lint:fix` | ESLint with autofix |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test` | Vitest (run-once) |
| `npm run test:watch` | Vitest in watch mode |
| `npm run test:coverage` | Vitest with v8 coverage |
| `npm run test:e2e` | Playwright end-to-end tests |
| `npm run verify` | lint + typecheck + test (the pre-PR gate) |

**Environment:** no secrets are required for local development. If you add one, document it in the PR and never commit the value.

---

## Editorial Standards

KarmicBush is not a wiki of opinions. It is a **falsifiable, sourced, and self-aware** dataset. Contributions are held to four standards:

| Standard | What it means |
|---|---|
| **Sourced** | Every non-trivial historical claim has a citation in the PR description. Wikipedia is a starting point, not an endpoint — prefer peer-reviewed work, primary sources, or recognized historians. |
| **Steelmanned** | Read a civilization in its own terms before judging it through ours. "Decline" is a relative word. |
| **Dual-lens balanced** | AP (karmic) and AS (bush) interpretations should be roughly equal in length and intellectual generosity. Don't moralize; don't fatalize. |
| **Falsifiable** | If a claim cannot in principle be wrong, it does not belong in the dataset. Move it to `docs/essays/`. |

**Contested claims** (e.g., Indo-European origins, dating of religious texts, numerical estimates for ancient populations) should present the **mainstream scholarly consensus** with a brief note acknowledging the dispute — not the contributor's preferred theory.

**Hot-button topics** (religion, colonialism, living political regimes) are welcome but require extra care, multiple citations, and explicit acknowledgement of perspectives we are *not* taking. Discuss in an issue before opening a PR.

---

## Dual-Lens Rule (AP / AS / Synthesis)

Every event added to `src/data/civilizations.ts` must carry **three** siblings:

```ts
{
  id: "fall-of-rome",
  title: "Fall of the Western Roman Empire",
  year: "476 CE",
  region: "Mediterranean",
  civilizationIds: ["rome", "byzantine"],
  summary: "One-sentence neutral summary.",
  karmicInterpretation: "...the AP reading — structural, consequential, patterned...",
  bushInterpretation: "...the AS reading — contingent, accidental, branching...",
  synthesisInterpretation: "...how the two axes compose into the actual outcome...",
  tags: ["collapse", "migration", "institutions"],
}
```

Rules:

1. Neither `karmicInterpretation` nor `bushInterpretation` may be blank or a single sentence.
2. They should be **roughly similar in length** (±50%).
3. `synthesisInterpretation` should not merely repeat AP or AS — it should name the **interaction**.
4. `civilizationIds` must reference civilizations that actually exist in the dataset. Data tests enforce this.
5. `tags` use short, lowercase, stable motifs. Reuse existing tags where possible.

---

## Data Contribution Guide

**Adding a civilization** (example: Nubian kingdoms)

1. Pick a stable, lowercase, kebab-case `id` (e.g., `nubian-kingdoms`). Once merged it is a public key — treat it as such.
2. Fill every required field. Empty arrays are fine; missing fields are not.
3. Scores are integers in `[0, 10]`. They are **relative to this civilization's own era and peers**, not a global ranking.
4. `strengths[]` captures dharmic virtues (AP). `randomShocks[]` captures exogenous events (AS). `imbalances[]` captures extractive or fragility-accumulating patterns (AP debt).
5. Coordinates (if used by a future map schema) should be the civilization's rough centroid in decimal degrees (`[lon, lat]`).
6. Add at least **two citations** in the PR description — one primary or academic, one overview.

**Adding or editing an event**

1. Follow the Dual-Lens Rule above.
2. If you're editing an existing event, preserve the `id` even if you rename the title — breaking `id`s breaks deep-links.
3. If an event touches civilizations outside the current set, consider whether those civilizations should themselves be added.

**Tests will fail** on:

- Duplicate civilization or event `id`s
- Scores outside `[0, 10]`
- Event referencing a missing `civilizationId`
- Missing AP, AS, or synthesis interpretation
- Empty `tags` array

---

## Code Contribution Guide

**Keep components presentational.** Data lives in `src/data/`, logic in `src/lib/`, UI in `src/components/`.

**Extract when files grow.** If a component crosses ~250 lines, extract sub-components or hooks.

**Prefer pure functions.** Anything in `src/lib/` should be testable without React. Side-effectful hooks go in `src/hooks/`.

**Use the design tokens.** `text-primary`, `bg-accent`, `text-muted-foreground`, `border-border`. Never `text-white`, `text-[#fff]`, or inline hex colors.

**Types first.** New data shapes go through a Zod schema in `src/lib/validators.ts`. Infer TypeScript types from the schema (`z.infer<typeof schema>`), not the other way around.

**Avoid `any`.** If you need an escape hatch, write `// eslint-disable-next-line @typescript-eslint/no-explicit-any -- reason` and explain.

**Avoid dead code.** Remove unused imports, variables, and commented-out blocks before opening a PR.

---

## Testing Guide

Every bug fix should include a regression test. Every new feature should include at least a smoke test. KarmicBush runs four layers of tests:

### 1. Data integrity tests — `src/data/__tests__/`

These guard the dataset. They fail the build if anyone:

- introduces a duplicate id
- omits a required field
- writes a score outside `[0, 10]`
- references a civilization that doesn't exist
- forgets one of the three interpretations

**Run:** `npm run test`

### 2. Library tests — `src/lib/__tests__/`

Pure-function tests for `cn()`, Zod validators, and scoring helpers. Fast and deterministic.

### 3. Hook and component tests — `src/hooks/__tests__/`, `src/components/__tests__/`

Use `@testing-library/react`. Prefer accessible queries (`getByRole`, `getByLabelText`) over `getByTestId`.

Example:

```ts
import { render, screen } from "@testing-library/react";
import CivilizationCard from "@/components/CivilizationCard";
import { civilizations } from "@/data/civilizations";

it("renders the civilization name as a heading", () => {
  render(<CivilizationCard civilization={civilizations[0]} />);
  expect(screen.getByRole("heading", { name: civilizations[0].name })).toBeInTheDocument();
});
```

### 4. End-to-end tests — `e2e/*.spec.ts`

Playwright, cross-browser. Keep them thin — one or two scenarios per major user flow. Heavy assertion logic belongs in unit tests.

### Coverage expectations

- `src/lib/` and `src/data/` — aim for **≥ 90% line coverage**.
- `src/hooks/` — aim for **≥ 80%**.
- `src/components/` — smoke test at minimum for every exported component.

Coverage is reported by `npm run test:coverage` and uploaded to CI artifacts.

---

## Branch, Commit, and PR Conventions

**Branch naming**

- `data/` — civilization or event dataset changes
- `civ/` — a specific civilization (e.g. `civ/nubian-kingdoms`)
- `event/` — a specific event
- `feat/` — new feature / visualization
- `fix/` — bug fix
- `refactor/` — no behavioral change
- `test/` — tests only
- `docs/` — documentation only
- `chore/` — tooling, deps, CI
- `a11y/` — accessibility
- `i18n/` — localization

**Commit messages** follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(data): add Nubian kingdoms civilization
fix(map): correct Persepolis coordinates
docs: explain Law IV with Roman example
test(data): validate event civilizationIds
refactor(laws): extract laws array to src/data/laws.ts
chore(ci): pin Node to 20.x in CI matrix
```

Keep the subject ≤ 72 chars. Body (optional) wraps at 100 chars and explains *why*, not *what*.

---

## Pull Request Process

1. **Open an issue first** for non-trivial changes. We may already be working on it, or have context that saves you time.
2. **Fork and branch** from `main`. Keep PRs small and focused — one logical change per PR.
3. **Run `npm run verify` locally** before pushing. CI will run the same commands.
4. **Fill out the PR template completely**, including:
   - **What**: a one-line summary.
   - **Why**: the contribution's motivation.
   - **Sources**: citations for any historical claims (data PRs).
   - **Lens balance**: confirm AP + AS + synthesis readings exist for new events.
   - **Tests**: what new tests you added; how to verify the change.
   - **Screenshots** or a short screen-recording for UI changes.
   - **Breaking changes**: explicitly note any, even in the dataset (e.g., renamed `id`s).
5. **Respond to review**. A maintainer typically responds within 7 days. Substantive disagreements are resolved by discussion, not authority. If you disagree with a review comment, say so and explain.
6. **Rebase, don't merge.** Keep history linear.
7. **Squash & merge** is the default merge strategy.

CI must be green before merge. If CI is flaky, *fix the flake*; don't just re-run.

---

## Review Criteria

A reviewer will ask, in order:

1. **Is the change sourced?** (Data / theory PRs)
2. **Are both axes balanced?** (Event / interpretation PRs)
3. **Does it pass `npm run verify`?**
4. **Does it include tests?**
5. **Is the blast radius reasonable?** (Is this really one logical change?)
6. **Does it introduce accessibility, performance, or bundle regressions?**
7. **Does it follow the style guide and design tokens?**
8. **Is the commit history clean and conventional?**

Every point is negotiable with evidence. "Because I prefer it" is not evidence.

---

## Style Guide

- **TypeScript strict mode**. No `any` without comment.
- **Components**: small, single-purpose. Extract when a file passes ~250 lines.
- **Tailwind**: semantic tokens only. Never `text-white`; always `text-foreground`.
- **Animation**: `framer-motion` for layout transitions, CSS for ambient effects, Canvas for high-density visualizations.
- **Imports**: absolute via `@/…` for cross-folder; relative only within the same folder.
- **File names**: `PascalCase.tsx` for components, `kebab-case.ts` for utilities and hooks (matching existing conventions).
- **No dead code**, no commented-out blocks, no `console.log` in committed code (use the toast system or a real logger).

ESLint and TypeScript enforce most of this. Run `npm run lint:fix` before pushing.

---

## Accessibility

KarmicBush should be usable by everyone. Hard rules:

- Every interactive element is keyboard-reachable with a visible focus state.
- Every non-text control has an accessible name (`aria-label`, `aria-labelledby`, or visible text).
- Respect `prefers-reduced-motion`: no indispensable information is conveyed only by animation.
- Color contrast meets WCAG AA (4.5:1 body, 3:1 large text). The design tokens are chosen to do this; don't override them.
- Do not rely on color alone to convey meaning.

Run an axe or Lighthouse audit locally when changing UI significantly, and attach the result to the PR if the change is large.

---

## Performance Budget

Soft targets — trigger a discussion if a PR regresses them meaningfully:

- Initial JS payload (gzip): **< 200 KB**
- Time to interactive (desktop, cold load): **< 3 s**
- Main-thread work during map interaction: stay at 60 FPS on a mid-range 2020 laptop
- Image assets: use SVG where possible; otherwise compressed WebP/AVIF

If you add a heavy dependency, justify it in the PR. Consider dynamic import (`import()`) for features that are not on the critical path.

---

## Security & Reporting Vulnerabilities

Do **not** report security vulnerabilities via public issues. Follow the private process in [SECURITY.md](./SECURITY.md).

For non-security bugs, open an issue with the bug template.

---

## Governance

KarmicBush is maintainer-stewarded, consensus-driven.

- **Maintainers** have commit/merge rights and are listed in `MAINTAINERS.md` (to be added).
- **Decisions** are made publicly in issues and PRs. Controversial decisions go to a dedicated issue labeled `governance`.
- **Disagreement** is resolved by: discussion → additional sources / tests → maintainer call, in that order.
- **Becoming a maintainer** typically follows sustained, high-quality contribution across 10+ merged PRs *and* demonstrated judgment in reviews. Maintainers nominate; existing maintainers confirm by lazy consensus.

This project is a **long game**. We prefer one well-cited PR to ten hot takes.

---

## Licensing of Contributions

- **Code** is licensed under [MIT](./LICENSE).
- **Data, interpretations, and written essays** are licensed under [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

By submitting a contribution you agree to license it under these terms and confirm you have the right to do so. If your contribution includes material from third parties, cite it and ensure the licenses are compatible.

---

## Recognition

Every merged contributor is listed in the GitHub contributor graph. Substantive contributors — datasets, major features, sustained review — are recognized in release notes and (once we have one) a `CREDITS.md`.

If you want to be recognized under a different name or identity than your commit metadata, say so in the PR; we will honor it.

---

> *"Karma gives history its direction. Randomness gives it its shape. Contributors give it its memory."*

Welcome aboard.
