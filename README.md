# Cosmic Generator at 2050

[Read the Korean essay](https://cosmic-generator-at-2050.vercel.app/) · [Try the simulator](https://cosmic-generator-at-2050.vercel.app/#simulator)

How far can an AI act on its own while an approval is in transit? Start with
a 20-minute round trip to Mars, then follow nine chapters from 2026 to 2056.
The page includes a short English abstract.

## Evidence and assumptions

The six HAL papers inform the essay. Integer-level resource estimates come
from L4 Table 3.3. Intermediate levels, the chronology and the narrative
are author scenarios. The 2056 epilogue is fiction. See the calculation
notes and the source index for unit conversions and disagreements with L4.

- **L1** — Hierarchical Abstraction is All You Need: Continual AI Consciousness through Sleep-Wake Cycles
- **L3A** — A Backpropagation Approach to Multi-Level AI Orchestration (Agent-Neural Isomorphism)
- **L3B** — Cognitive Load Distribution Through Hierarchical Abstraction (7±2 Rule)
- **L4** — Road to HAL9: Energy-Intelligence Scaling Laws with Uncertainty Quantification
- **L5** — Hierarchical Abstraction is Emergence (Field-Theoretic Framework)
- **ROADMAP** — HAL Implementation Roadmap 2025–2028

## Editing

- `src/content/journey.ts` contains the chapters and transitions.
- `src/content/ko.ts` contains the introduction, explanatory notes and chart text.
- `src/content/en.ts` contains the abstract.
- `src/data/sources.ts` pins paper revisions. `src/data/citations.ts` maps citations to sections.
- `src/data/energy-scaling.ts` feeds the power chart and the integer rows of `src/data/cluster-milestones.ts`.
- `src/data/scenario-model.ts` calculates when both power and installed hardware reach the next level. The default scenario starts at HAL7 in 2045 and reaches HAL9 resources around 2062.1. Changing the exponent changes relative throughput. Human review time affects the number of completed approvals per day.

## Local development

Use Node.js 20 and pnpm 9 to match CI.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

To check the model and serve the production export locally, run

```sh
pnpm test
pnpm exec tsc --noEmit
pnpm lint
pnpm build
node --test tests/export.test.mjs
python3 -m http.server 8765 --directory out
```

Open <http://127.0.0.1:8765/>. Check that a 20-minute trip with 6-minute
updates yields three revisions. Set the round trip to 18 minutes and
expect two. An update simultaneous with the reply is excluded.

## Deployment

The Next.js app builds a static export. The Vercel Deploy workflow publishes
previews for pull requests and deploys pushes to `main` to production.
Leave `NEXT_PUBLIC_BASE_PATH` unset for the root deployment. For an optional
subpath build, set it to `/cosmic-generator-at-2050` at build time.

## License

MIT — see LICENSE.
