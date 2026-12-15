# Phase 2 Design — ESP8266 Starter Lab

Date: 2026-12-15

## Intent

Phase 1 delivered the shell: routing, layout, navigation, design tokens, and a working
LocalStorage progress store. The seven module pages and nine project pages are still
shells that say "being assembled in later phases." Phase 2 turns them into the actual
interactive lab the app promises: real lessons, honest interactives, auto-graded
quizzes, and progress that visibly responds.

Why: the product is an interactive learning platform, not a static docs site. A learner
should be able to open any module, read a correct lesson, try an interactive, take a
knowledge check, see the score persist, and know which project uses the concept.

## Goals

- Every one of the 7 modules has real lesson content: explanation, code, safety notes,
  and a knowledge-check quiz.
- Every one of the 9 projects has a real guide: wiring, code, expected output, and test
  steps.
- One honest interactive: a clickable pinout explorer on `/resources/pinout` (table-based,
  shows details/warnings on selection; no fake hardware).
- Per-module quizzes plus one final assessment, auto-graded with feedback and saved via
  the existing progress store.
- Dashboard reflects quiz scores and module/project completion.
- Core content works offline after load; only external download links need network.

## Non-goals

- No backend, database, auth, paid API, or device communication of any kind.
- No new runtime dependency. `prismjs` is already installed and will be used.
- No bespoke visual design per module — one shared visual language.
- No downloadable PDFs or printable handouts.

## Anti-goals

- Never imply the browser executes or simulates real hardware. The walkthrough is
  labeled "expected output — not a live device."
- Never teach unsafe wiring: 3.3V logic only, never 5V into a GPIO; A0 ADC safety stated
  for NodeMCU (onboard divider, ~3.3V max) versus bare ESP8266 (1.0V max).
- No placeholder text of the form "coming in a later phase" left on module/project pages.

## Constraints

- React 19, Vite 8, JavaScript (no TypeScript), Tailwind CSS v4, Lucide React,
  React Router 7 (HashRouter), Prism.js.
- LocalStorage key `esp8266-starter-lab:v1` and its existing shape must stay compatible.
- GitHub Pages base path `/esp8266-starter-lab/` must keep working.
- Existing patterns: `src/data/*` metadata, `src/components/ui/PageHeader`,
  `useProgress()` context, immutable state updates.

## Approaches considered

- **A — Data-driven content + shared renderers (chosen).** Lessons, quizzes, code,
  pin, and circuit facts live in structured `src/data/` files. A small set of reusable
  components renders any module or project. Smallest complete change, consistent, and
  every content fix applies everywhere. Tradeoff: topics share one visual language.
- **B — Bespoke page per module.** More tailored, but roughly seven times the code and
  no shared fixes. Rejected as over-engineering.
- **C — Vertical slice.** One module fully built, others left as shells. Fast feedback,
  but leaves most modules empty and does not meet "real module content." Rejected.

## Decisions made by the builder (my calls)

- New data files: `src/data/lessons.js`, `src/data/quizzes.js`, `src/data/pins.js`,
  `src/data/circuits.js`. Code samples live beside lessons in `lessons.js` so a lesson
  section and its code cannot drift apart.
- New shared components in `src/components/learn/`: `LessonView`, `Quiz`, `CodeBlock`,
  `PinoutExplorer`.
- Pure grading logic in `src/utils/quiz.js`, kept separate from React so it can be
  unit-tested directly.
- The `Quiz` component is reused by every module and by the final assessment; the
  assessment draws from the same question bank tagged by topic.
- Submitting a quiz saves the score (`quizScore/quizTotal`, latest attempt wins) and
  marks the module complete; no pass threshold. The manual "Mark module complete" button
  remains as an override.
- Pinout explorer lives on `/resources/pinout` only (clickable row → detail/warning panel).
  Circuit diagrams and "expected output" are static, honest content inside lesson/project
  pages (no animated simulator, no live device).
- `CodeBlock` uses the already-installed `prismjs` for highlighting.
- Vitest is added as a **dev-only** dependency to unit-test quiz grading and progress
  helpers. UI behavior stays verified by a temporary Playwright smoke script (no
  permanent browser-test dependency).
- Progress schema stays at `v1`; new quiz/assessment data uses the existing fields
  (`modules[id].quizScore`, `modules[id].quizTotal`, `assessment.score/total`).

## Left to the plan

Sequence, exact file list, test cases, and verification commands are the next step via
`writing-plans`. Implementation must be test-first for the pure logic (quiz grading and
progress helpers), then the UI components, then a browser smoke test across
desktop/mobile.
