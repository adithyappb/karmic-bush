<div align="center">

# KarmicBush

### A probabilistic grammar for civilizational history

*History is neither a script nor a dice roll. It is a bush — pruned by consequence, branched by chance.*

[![CI](https://github.com/karmicbush/karmicbush/actions/workflows/ci.yml/badge.svg)](https://github.com/karmicbush/karmicbush/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-gold.svg)](./LICENSE)
[![Data: CC BY-SA 4.0](https://img.shields.io/badge/Data-CC%20BY--SA%204.0-teal.svg)](https://creativecommons.org/licenses/by-sa/4.0/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/Code%20of%20Conduct-Contributor%20Covenant-purple.svg)](./CODE_OF_CONDUCT.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue.svg)](./tsconfig.json)
[![Tests: Vitest](https://img.shields.io/badge/tests-vitest-6E9F18.svg)](./vitest.config.ts)

[**Contributing**](./CONTRIBUTING.md) · [**Code of Conduct**](./CODE_OF_CONDUCT.md) · [**Security**](./SECURITY.md) · [**Discussions**](https://github.com/karmicbush/karmicbush/discussions) · [**Issues**](https://github.com/karmicbush/karmicbush/issues)

</div>

---

## Table of Contents

1. [What is KarmicBush?](#what-is-karmicbush)
2. [The Two Axes: Purpose and Surprise](#the-two-axes-purpose-and-surprise)
   - [AP — The Axis of Purpose (Karmic Theory)](#ap--the-axis-of-purpose-karmic-theory)
   - [AS — The Axis of Surprise (Bush / Random Theory)](#as--the-axis-of-surprise-bush--random-theory)
   - [The Synthesis Equation](#the-synthesis-equation)
3. [The Six Laws of Karmic Bush](#the-six-laws-of-karmic-bush)
4. [Features](#features)
5. [Architecture](#architecture)
6. [Quickstart](#quickstart)
7. [Development Workflow](#development-workflow)
8. [Testing](#testing)
9. [Project Layout](#project-layout)
10. [Contributing](#contributing)
11. [Roadmap](#roadmap)
12. [License](#license)
13. [Acknowledgments](#acknowledgments)

---

## What is KarmicBush?

**KarmicBush** is an open-source, public-good atlas of human civilizations — an explorable, falsifiable, and sourced dataset visualized through complementary interpretive lenses.

Most histories are written as **either** a moralized march of cause and consequence, **or** a chronicle of accidents and great men. KarmicBush treats those framings as two *axes* of the same space and teaches you to read them together.

- It is **a dataset**: 21 civilizations, dozens of pivotal events, recurring patterns, and the textual substrate of human thought.
- It is **an interactive atlas**: an animated world map, a knowledge-flow map, and a civilization explorer.
- It is **a theory**: the Six Laws of Karmic Bush, formulated axiomatically and designed to be falsified.
- It is **a community project**: anyone — historians, philosophers, designers, engineers, curious minds — can contribute.

This is not prophecy. It is a **falsifiable, sourced, evolving** model — designed to be argued with, improved, and used as a shared memory system for the patterns humanity keeps repeating.

---

## The Two Axes: Purpose and Surprise

Every event in KarmicBush is read simultaneously on two orthogonal axes. Together they span the space in which civilizational outcomes actually live.

### AP — The Axis of Purpose (Karmic Theory)

> *"History has a gradient. Choices leave residue. Civilizations accumulate the consequences of what they cultivate and what they neglect."*

**AP** stands for the **Axis of Purpose** — the karmic dimension. It treats history as **directional, consequential, and structured**. Along AP, a civilization is not a blank slate; it carries forward the moral and structural weight of its past choices.

On the Axis of Purpose, we ask:

- What did this civilization *cultivate* — trust, openness, ecological care, elite accountability, knowledge, pluralism?
- What did it *extract* without reciprocity — labor, land, truth, dignity, ecology?
- What is the **karmic debt** it has accumulated, and how does that debt shape its fragility to the next shock?
- What **substrate** (language, ritual, memory) will survive even if its political form collapses?

Formally, AP is represented in KarmicBush as a small set of directional signals attached to every civilization:

| Signal | Interpretation |
|---|---|
| `trustScore` (0–10) | How high-trust is this civilization's public life? |
| `opennessScore` (0–10) | How porous is it to outside ideas, peoples, and critique? |
| `ecologyScore` (0–10) | How well does it metabolize its environment without exhausting it? |
| `renewalPotential` (0–10) | How likely is it to reform itself rather than break under pressure? |
| `strengths[]` | Dharmic virtues — things it does *structurally* well. |
| `imbalances[]` | Latent debts — things it extracts or suppresses. |

> **AP is not moralism.** It does not claim that "good" civilizations win. It claims that the *distribution* of these variables defines a **probability landscape** — the terrain over which randomness will later roll its dice.

### AS — The Axis of Surprise (Bush / Random Theory)

> *"History is a bush, not a ladder. Branches multiply, most die, a few flower — and the ones that survive rarely look like the ones that were predicted."*

**AS** stands for the **Axis of Surprise** — the contingent, stochastic, evolutionary dimension. It treats history as **branching, noisy, and shaped by accidents**. Along AS, no future is guaranteed; every outcome is one of many possible worlds collapsed by a shock, a personality, a weather pattern, a mistake.

On the Axis of Surprise, we ask:

- What **random shocks** struck this civilization — plagues, droughts, meteors, singular individuals, migrations, technological surprises?
- Which **branches** became the timeline we now call history, and which equally-plausible branches were pruned?
- Where did **contingency** matter most — and how differently might things have unfolded if a small variable flipped?
- How does **randomness amplify or mute** structural karma?

Formally, AS is represented in KarmicBush as:

| Signal | Interpretation |
|---|---|
| `randomShocks[]` | Exogenous events the civilization did not choose. |
| `keyEvents[]` | Inflection points where contingency visibly shaped trajectory. |
| `bushInterpretation` | A reading of an event that foregrounds accident, timing, and counterfactual. |
| `tags[]` | Stochastic motifs (e.g., `plague`, `diaspora`, `conquest`, `weather`). |

> **AS is not fatalism.** It does not claim that history is "just random." It claims that **randomness does real work** — it is a first-class force, not a residual error term, and any theory that erases it is lying about history.

### The Synthesis Equation

KarmicBush's thesis, in one line:

> **civilizational outcomes = structural karma × random shock × cultural response**

Or, in the project's internal shorthand:

```
Outcome(t+1) = Response( Shock(t) | Landscape = Karma(t) )
```

- **AP (Karma)** sets the probability landscape: where the valleys and peaks are.
- **AS (Surprise)** chooses the branch: which valley today's dice roll into.
- **Response** decides whether the branch flowers or breaks — and quietly updates `Karma(t+1)` for the next round.

Every major event in the dataset therefore has **three** sibling readings:

- `karmicInterpretation` — how it looks along AP.
- `bushInterpretation` — how it looks along AS.
- `synthesisInterpretation` — how the two axes compose into the actual historical outcome.

You are encouraged to disagree with any of them. The dataset is version-controlled precisely so that disagreement is productive.

---

## The Six Laws of Karmic Bush

| # | Law | Plain statement | Formal sketch |
|---|---|---|---|
| I | **Structural Karma** | A civilization's distribution of trust, openness, ecology, and elite accountability defines its probability landscape. | `P(collapse | shock) ∝ 1 / (Trust × Openness × Ecology × Renewal)` |
| II | **Stochastic Branching** | Random shocks select among the futures karma made possible. | `Branch(t+1) = sample( futures(t) | weights = karma(t) )` |
| III | **Cultural Response** | The same shock destroys a brittle civilization and renews a resilient one. | `Outcome = f(Karma, Shock, Response); ∂Outcome/∂Response maximal near criticality` |
| IV | **Karmic Debt** | Extraction without reciprocity accumulates as latent fragility. | `Debt(t) = ∫ (extraction − reciprocity) dt ; Fragility ∝ Debt` |
| V | **Cyclical Renewal** | Substrate (language, knowledge, ritual) survives political form. | `Substrate persists across regime change; Form is contingent, Memory is karmic` |
| VI | **Falsifiability** | Where the data contradicts, the theory updates. | `If outcomes are independent of structural state, the karmic axis is rejected.` |

See [`src/data/laws.ts`](./src/data/laws.ts) for the canonical machine-readable form.

---

## Features

- **History Flow Map** — 21 civilizations placed on an accurate world map, animated across time.
- **Knowledge Flow Map** — evolution of language families, writing, mathematics, medicine, weaponry, technology.
- **Dual-Lens Reader** — every major event carries karmic (AP), bush (AS), and synthesis interpretations.
- **Civilization Explorer** — dharmic strengths, structural imbalances, random shocks, philosophies, renewal scores.
- **Pattern Engine** — recurring civilizational motifs (elite capture, ecological overshoot, syncretic renewal, …).
- **The Six Laws** — formal theory presented axiomatically with falsifiable claims.
- **Accessible by design** — keyboard navigation, semantic design tokens, `prefers-reduced-motion` respected.
- **Typed data layer** — Zod-validated schemas for civilizations, events, laws, and patterns.

---

## Architecture

KarmicBush is a single-page React application with a pure, typed, validated data layer.

```
 ┌──────────────────────────────────────────────────────────────┐
 │                      User / Contributor                       │
 └───────────────┬──────────────────────────────┬────────────────┘
                 │                              │
        view / interact                  edit data / code
                 │                              │
 ┌───────────────▼─────────────┐   ┌────────────▼───────────────┐
 │    Presentation Layer       │   │    Data / Theory Layer     │
 │    React + Tailwind +       │   │    civilizations.ts        │
 │    Framer Motion + Canvas   │   │    events.ts               │
 │                             │   │    laws.ts                 │
 │    shadcn/ui primitives     │   │    patterns.ts             │
 └───────────────┬─────────────┘   └────────────┬───────────────┘
                 │                              │
                 │         validated via        │
                 └───────────► Zod ◄────────────┘
                            (src/lib/validators.ts)
                                  │
                 ┌────────────────▼────────────────┐
                 │   Tests (Vitest + Testing Lib)  │
                 │   Data integrity · scoring ·    │
                 │   hooks · utilities · a11y      │
                 └─────────────────────────────────┘
```

**Stack:** React 18 · Vite · TypeScript (strict) · Tailwind CSS · Framer Motion · HTML5 Canvas · shadcn/ui · Zod · Vitest · Playwright.

---

## Quickstart

```bash
git clone https://github.com/karmicbush/karmicbush.git
cd karmicbush
npm install           # or: bun install / pnpm install
npm run dev           # http://localhost:8080
```

Node **20+** recommended. Any of `npm`, `bun`, or `pnpm` works — the project ships without a committed lockfile so contributors can use the package manager they prefer (CI pins one).

---

## Development Workflow

```bash
npm run dev             # start the dev server
npm run build           # production build
npm run preview         # preview the production build locally
npm run lint            # eslint
npm run lint:fix        # eslint with autofix
npm run typecheck       # tsc --noEmit
npm run test            # vitest unit + integration tests (once)
npm run test:watch      # vitest in watch mode
npm run test:coverage   # vitest with v8 coverage
npm run test:e2e        # playwright end-to-end tests
npm run verify          # lint + typecheck + test, the pre-PR check
```

Before opening a PR, run `npm run verify`. CI runs the same commands.

---

## Testing

KarmicBush takes its own falsifiability clause seriously. The dataset and the code are both under test.

- **Data integrity tests** (`src/data/__tests__/`) — every civilization has a unique id, all required fields, scores in `[0, 10]`, and every event references only real civilizations with three interpretations present.
- **Library tests** (`src/lib/__tests__/`) — the `cn` utility, Zod validators, and karmic-scoring helpers.
- **Hook tests** (`src/hooks/__tests__/`) — `useIsMobile` against a mocked `matchMedia`.
- **Component smoke tests** (`src/components/__tests__/`) — key views render without errors and honor accessibility expectations.
- **End-to-end tests** (`e2e/`) — Playwright drives the real app across Chromium, Firefox, and WebKit.

Run everything with `npm run verify`. Coverage reports land in `coverage/` after `npm run test:coverage`.

---

## Project Layout

```
src/
  components/          React UI components (presentational)
    ui/                shadcn/ui primitives
    APASSection.tsx    AP (Purpose) × AS (Surprise) introduction
    FlowMap.tsx        History flow map
    KnowledgeFlowMap.tsx
    LawsOfKarmicBush.tsx
    DualLensSection.tsx
    CivilizationExplorer.tsx
    ...
  data/
    civilizations.ts   Primary civilizations dataset
    worldMap.ts        Simplified GeoJSON polygons for the map base
    laws.ts            The Six Laws in machine-readable form
    __tests__/         Data-integrity tests
  hooks/
    use-mobile.tsx
    use-toast.ts
  lib/
    utils.ts           cn() and other tiny helpers
    validators.ts      Zod schemas for civilizations, events, laws
    scores.ts          Pure functions over karmic scores
  pages/
    Index.tsx          Single-page composition
    NotFound.tsx
  test/
    setup.ts           Vitest setup: jest-dom, matchMedia shim
  index.css            Design tokens, semantic colors, utilities
e2e/
  home.spec.ts         Playwright smoke tests
.github/
  workflows/ci.yml     Lint + typecheck + test + build on every PR
  ISSUE_TEMPLATE/      Bug, feature, research, accuracy templates
  PULL_REQUEST_TEMPLATE.md
```

**Design system rule:** all colors live as HSL CSS variables in `src/index.css`. Components use semantic tokens (`text-primary`, `bg-accent`, …), never raw colors.

---

## Contributing

**You don't need to be a developer to contribute.** Historians, philosophers, scientists, designers, translators, and curious minds are all welcome.

| I want to… | Where to start |
|---|---|
| Add a civilization | [`src/data/civilizations.ts`](./src/data/civilizations.ts) |
| Write an AP/AS/synthesis reading | [`src/data/civilizations.ts`](./src/data/civilizations.ts) → `events` array |
| Falsify a Law | Open a [`research`](https://github.com/karmicbush/karmicbush/issues/new?labels=research) issue |
| Extend the Knowledge Map | [`src/components/KnowledgeFlowMap.tsx`](./src/components/KnowledgeFlowMap.tsx) |
| Fix history (dates, places, names) | Open an [`accuracy`](https://github.com/karmicbush/karmicbush/issues/new?labels=accuracy) issue |
| Build a new visualization | Open a [`feature`](https://github.com/karmicbush/karmicbush/issues/new?labels=feature) issue |
| Improve accessibility | Open an [`a11y`](https://github.com/karmicbush/karmicbush/issues/new?labels=a11y) issue |
| Write a test | See `src/**/__tests__/` for patterns |
| Translate | Open an [`i18n`](https://github.com/karmicbush/karmicbush/issues/new?labels=i18n) issue |
| Just lurk and learn | Star the repo and watch releases |

**Editorial standards in 30 seconds**

1. **Cite or it didn't happen.** Wikipedia is a starting point, not an endpoint.
2. **Steelman before you critique.** Read a civilization in its own terms first.
3. **Balance both axes.** AP (karmic) and AS (bush) readings receive equal generosity and equal rigor.
4. **Falsifiable or essay.** If a claim cannot in principle be wrong, move it to `docs/essays/`.

Full rules, editorial policy, PR checklist, and review process: **[CONTRIBUTING.md](./CONTRIBUTING.md)**.
Community norms: **[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)**.
Report vulnerabilities: **[SECURITY.md](./SECURITY.md)**.

---

## Roadmap

- [ ] Religion & Philosophy Flow Map
- [ ] Side-by-side time-synced playback (History ↔ Knowledge)
- [ ] Climate × civilization correlation overlays
- [ ] Citation database with one-click source links
- [ ] Multilingual translations (Hindi, Mandarin, Spanish, Arabic, Swahili, …)
- [ ] Embeddable widgets for educators
- [ ] AP / AS co-historian: LLM-assisted proposals for new dual-lens readings (human-reviewed)
- [ ] Public API for the dataset (`/api/v1/civilizations`, `/api/v1/events`)

Track progress on the [Projects board](https://github.com/karmicbush/karmicbush/projects).

---

## License

- **Code**: [MIT](./LICENSE)
- **Data, interpretations, and written essays**: [Creative Commons BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

By contributing you agree to license your contribution under these terms and confirm you have the right to do so.

---

## Acknowledgments

KarmicBush stands on the shoulders of every historian, archaeologist, philosopher, and storyteller who insisted that the past matters and is worth getting right. It draws inspiration from Carl Sagan's cosmic humility, the systems-thinking tradition, complexity science, evolutionary biology, and the world's wisdom traditions — Vedic, Buddhist, Stoic, Indigenous, Christian, Islamic, and beyond.

---

<div align="center">

*"Karma is the gradient. Randomness is the step. History is the walk."*

Built with interpretive humility. Not dogma, not propaganda — a living atlas of understanding.

</div>
