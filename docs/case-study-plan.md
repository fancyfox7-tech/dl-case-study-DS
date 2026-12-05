# Case study plan: How to build an agentic design system from scratch

**Status:** Planning only — no implementation in this branch.  
**Branch:** `case-study-plan` (never `main`)  
**Framing:** High-professional **UX case study** for hiring managers and design leaders — not a technical build doc, token encyclopedia, or audit report.  
**Content owner:** Des writes all final copy, media, prompt, and video. This doc only structures the story; it is not case study copy.  
**Context source:** `/cursor/stores/self/internal/case-study-context.md`  
**Voice source:** `/cursor/stores/self/internal/portfolio-voice.md` (same path: `/cursor/stores/bc-443b659d-884c-48bf-a88d-e86e578f0f44/internal/portfolio-voice.md`)

---

## Voice & structure reference

**Do not invent Des’s copy.** Future prose follows patterns observed on desilazova.com, documented in the voice guide above. This plan only points at those patterns.

### Portfolio case-study spine (align to this)

From Omniva / VMware / Documaster on her site:

1. **Hero claim** — often a two-beat / split-line claim  
2. **Meta / role** — scope, role, tags early (platform/scope/role/year + `[Tag_]`)  
3. **Problem** — wrong model named; concrete context; what was actually broken  
4. **Phased decisions** — process as numbered phases; each phase = one decision thesis (not a tool dump)  
5. **Show the work / collaboration** — rejected vs chosen, trade-offs, how decisions were settled; human checkpoints  
6. **Outcomes** — evidence over taste  
7. **Close** — **What stayed** / lessons, and **What I’d do differently**

### Notes for future copy (when Des writes)

| Pattern | Implication for this case study |
|---|---|
| First-person ownership | “I chose / I made the call…” — not soft “we explored” |
| Calm specificity | Short declarative openers; no hype adjectives; confidence from concrete trade-offs |
| Reframe the wrong model | Name the bad diagnosis (e.g. “more tools / more tokens”) then the real one (rules + brand locked before scale) |
| Trade-off grammar | “I chose X over Y because…” / exclusions as conscious judgment |
| Evidence over taste | Audits, Storybook, PRs, live demo as proof — lightly, not as the spine |
| AI as tool + human checkpoints | Agents as workflow partners; judgment and sign-off stay hers — never AI-as-author of the product story |
| One job per section | Problem ≠ process ≠ collaboration ≠ outcome |
| Headings as claims | Prefer decision theses over label headings when Des writes |

---

## Ground rules (non-negotiable)

1. **Figma is the sole source of truth.** Des designs in Figma; code is synced from Figma. Never state that code is the source of truth. Never “reverse” that relationship in the narrative.
2. **This page is a separate example page in the `dl-design-system` repo only.** **Never touch** `Portfolio-DL-2026` / desilazova.com.
3. **Missing components are listed, not invented.** No edits to components, tokens, styles, Storybook stories, or config on this planning branch.
4. **Branch + PR workflow** for any later implementation. This branch stays planning-only; no PR unless Des asks.
5. **Do not invent inspiration** or final copy. Mark gaps as `TODO (Des)`. The inspirational tile **exists in Figma** (design-system source of truth); capture/export for the page is still `TODO (Des)`.

---

## Story arc (primary structure)

Maps **portfolio case-study spine** → this page’s content beats. Keep UX narrative; demote token/audit/PR detail to appendix.

| Portfolio spine | This page beat | Intent (for the reader) |
|---|---|---|
| **Hero claim** | §1 Hero | Two-beat claim for hiring managers / design leaders (Des writes; light/terracotta signature OK) |
| **Meta / role** | §1b Meta strip (after hero) | Solo designer / builder; scope; year; `[Tag_]` — role clarity early |
| **Problem** | §2 Purpose (problem first) | Wrong model without a system; what DL_ actually solves |
| **Phased decisions** | §3–§6 Brand → Plan → Build → Agent | Each section = one decision thesis (brand first; plan for agents; prove small; agent-clear rules) |
| **Show work / collab + process** | §7 How used (+ light §8 Testing) | How the system is used (Figma agent / code prototype); trade-offs & human checkpoints; testing as rigor not center |
| **Outcomes** | §10 Outcomes | Evidence + qualitative shift — not a victory lap only |
| **What stayed / differently** | §10 close slots | Explicit **What stayed** · **What I’d do differently** |
| **Closing proof** | §11 Video | Live single-prompt demo (**YES** — after spine locked) |

Inspiration tile is **FOUND in Figma** — capture/export still `TODO (Des)`; do not invent content from memory. Token tables / audit tallies / PR lists stay in **Supporting evidence**.

---

## Audience

| Fact | Status |
|---|---|
| Primary readers: **hiring managers and design leaders** | **Answered** |
| System jobs: (1) component layer for future React portfolio; (2) case study of systems thinking + AI-assisted, agent-clear workflow | **Answered** (for structure) |
| Page lives only as an example in this repo | **Answered** |

`TODO (Des):` Final title · hero framing lines (signature: light first line / heavy terracotta second line — Des writes wording)

---

## Visual content strategy

**Principle:** The case study stands on the UX story + captures Des chooses. The Figma inspirational tile is **FOUND** in the design-system file (source of truth). **Do not invent** its content — Des captures/exports it for the page when ready.

### Visual inventory (candidate sources — Des chooses later)

| Candidate source | Purpose in the story | Capture status |
|---|---|---|
| Storybook / GitHub Pages screenshots | Proof the library is real and verified; light support for Testing or Build | `TODO (Des):` which frames · capture herself later |
| Figma screens — library / components | Brand + Build: visual system in its home | `TODO (Des):` which frames |
| Figma screens — tokens / variables | Planning intent (primitives vs semantics) *lightly* — not a token encyclopedia | `TODO (Des):` whether needed · which frames |
| Figma screens — agent-clear rules / MUST/NEVER | Agent layer: rules as design craft | `TODO (Des):` which frames |
| Figma inspirational tile / refs | Planning color — shows references that informed the system | **FOUND in Figma** — `TODO (Des):` capture/export; do not invent content |
| Grok / image gen | Only if Des **opts in** — never default | `TODO (Des):` opt-in yes/no · which beats if yes |
| Live agent use (screen capture) | How-used beat and/or end video | `TODO (Des):` Figma-agent demo in v1? · capture herself |
| Code prototyping flows (screen capture) | How-used: building with the React library | `TODO (Des):` code-prototype demo in v1? · capture herself |

`TODO (Des):` For each chosen source — capture herself vs generate (only where opted in) · which story beat each image supports

---

## Layout rules (for when the page is built)

Breakpoints (mobile-first): **Mobile 375–767** · **Tablet 768–1279** · **Desktop 1280+**

| Token | Mobile | Tablet | Desktop |
|---|---|---|---|
| `layout/columns` | 4 | 8 | 12 |
| `layout/gutter` | 16 | 24 | 24 |
| `layout/margin` | 24 | 40 | 64 |
| `layout/container-max` | fluid | fluid | **1152**, centered |
| `layout/section-spacing` | **48** | **64** | **80** |

Typography: Inter for actions / headings / body; Fira Code for metadata (mark, nav, labels, tags, captions). Sentence case; no italic; one terracotta focal point per viewport.

---

## Component inventory

### Shipped today (`src/` + stories)

| Component | Path | Metadata | Storybook |
|---|---|---|---|
| `Button` | `src/components/primitives/Button.jsx` | `src/metadata/button.json` | `stories/primitives/Button.stories.jsx` |
| `Tag` | `src/components/primitives/Tag.jsx` | `src/metadata/tag.json` | `stories/primitives/Tag.stories.jsx` |
| `Nav` | `src/components/layout/Nav.jsx` | `src/metadata/nav.json` | `stories/layout/Nav.stories.jsx` |
| `Footer` | `src/components/layout/Footer.jsx` | `src/metadata/footer.json` | `stories/layout/Footer.stories.jsx` |
| `CaseStudyCard` | `src/components/cards/CaseStudyCard.jsx` | `src/metadata/case-study-card.json` | `stories/cards/CaseStudyCard.stories.jsx` |

### Planned in Figma context — not all shipped (do not invent)

`SectionLabel`, `Mark`, `Section`, `HowItem`, `Hero`, `WorkGrid`, `HowIWork`, `About`, `Contact`

Also named in older docs / not assumed for this page: `Input`, `Checkbox`, `Radio`, `Toggle`, `Badge`, `InfoCard`, `ArticleCard`, `PrincipleCard`.

---

## Page sections (in story order)

### 0. Global chrome — Nav

| Field | Value |
|---|---|
| **Goal** | Quiet site chrome for the example page; does not compete with the case study hero |
| **Existing components** | `Nav` (code today is simpler than Figma Breakpoint variants — sync planned, not invented here) |
| **Missing components** | Full Nav variants (Tablet menu, Mobile / Mobile open, Open to Work + pulse); optional standalone `Mark` |
| **Content Des provides** | Active-link treatment on this example page; whether status shows |
| **Layout** | Height 68; side padding = `layout/margin`; Figma/PR guidance: **non-sticky** |

`TODO (Des):` Nav active state · Open to Work on/off for this page

---

### 1. Hero — claim

| Field | Value |
|---|---|
| **Portfolio spine** | Hero claim (split / two-beat line) |
| **Goal** | One composition: a **claim**, not a changelog. Optional light first line / heavy terracotta second line. Hiring managers / design leaders should get the thesis in one breath |
| **Existing components** | `Tag` (static); optional single `Button` CTA |
| **Missing components** | `Hero`; `SectionLabel` |
| **Voice note** | Des writes — first-person ownership when the claim is hers; calm specificity; no hype |
| **Layout** | Section spacing 48 / 64 / 80; content in container (Desktop max 1152). No inset “dashboard” of meta |

`TODO (Des):` Split-line claim · supporting sentence · CTA · cover image yes/no

---

### 1b. Meta / role strip

| Field | Value |
|---|---|
| **Portfolio spine** | Meta strip — role clarity early |
| **Goal** | Orient the reader: role (solo designer/builder), scope (personal agentic design system), timeframe, bracket tags — before the problem deep-dive |
| **Existing components** | `Tag` |
| **Missing components** | Meta strip / case-study header pattern if not composed from tokens + `Tag` — **list if needed, do not invent** |
| **Layout** | Compact row under hero; Mobile stacks |

`TODO (Des):` Role line · scope · year · tags (`[Tag_]` via component)

---

### 2. Purpose — problem first, then what DL_ solves

| Field | Value |
|---|---|
| **Portfolio spine** | Problem — wrong model → real failure |
| **Story beat** | Purpose (problem first) |
| **Goal** | Name the **wrong model** (interpret freely / bolt on tools / skip a system) and the operational pain **without** a design system, then what DL_ solves. Product-design language — not a feature list |
| **Existing components** | Optional static `Tag`s |
| **Missing components** | `Section`, `SectionLabel`, prose block |
| **Voice note** | Reframe over catalog; evidence later — problem stays human-stakes |
| **Structure slots (Des writes all prose)** | See content slots below |
| **Layout** | Body ~8 cols Desktop; section spacing 48/64/80 |

**Content slots — problem (without a design system)**

| Slot | Scaffolding (not copy) | Status |
|---|---|---|
| Inconsistency | UI and decisions drift across surfaces | `TODO (Des):` which pains matter most · wording |
| Slow handoff | Design ↔ eng friction without a shared system | `TODO (Des)` |
| Hard maintenance | Changes are expensive and error-prone | `TODO (Des)` |
| Interpretation tax | Humans and agents *interpret* instead of following clear rules | `TODO (Des)` |

**Content slots — what DL_ solves**

| Slot | Scaffolding (not copy) | Status |
|---|---|---|
| Consistency | One visual + interaction language | `TODO (Des)` |
| Maintenance ease | Change once; system carries it — **explicit benefits/maintenance slot** | `TODO (Des):` benefits + how maintenance gets easier |
| Agent-clear outputs | Rules written so agents follow, not guess | `TODO (Des)` |
| Figma→code pipeline | Design remains source of truth; code syncs from Figma | `TODO (Des)` |
| Why she needs it | Portfolio component layer + systems thinking + AI-assisted workflow | `TODO (Des)` |

`TODO (Des):` Full purpose narrative from the slots above · prioritize which problem pains lead

---

### 3. Brand / visual identity first

| Field | Value |
|---|---|
| **Portfolio spine** | Phased decision — Phase: brand before system |
| **Story beat** | Brand first |
| **Goal** | One decision thesis: look & feel locked the system *before* components and tokens (minimal light canvas, palette, shapes, Inter + Fira Code semantic split, rules). Brand = decision layer; tokens encode later |
| **Existing components** | None required — avoid a swatch encyclopedia |
| **Missing components** | `Section`; optional specimen only if Des designs it in Figma |
| **Visuals** | Prefer Figma library screens or live specimens Des captures — see Visual inventory |
| **Facts for Des to draw on** | Palette (white, ink, terracotta `#A63D1F`, border, surface); type split; pill buttons/tags; card radius 16; signature hero line pattern; earlier dark/non-Inter exploration → final light + Inter + Fira Code |
| **Layout** | Content column; light visual support only if it serves the story |

`TODO (Des):` Brand section copy · narrative vs specimens · which captures

---

### 4. Planning — method and agentic structure intent

| Field | Value |
|---|---|
| **Portfolio spine** | Phased decision — Phase: plan the structure agents can follow |
| **Story beat** | Planning |
| **Goal** | Decision thesis: how she planned (Claude / Cloud as tools); why primitives vs semantics + clear rules → **consistent, stable agent outputs**. Trade-offs / exclusions as judgment. Not a token textbook |
| **Existing components** | None specific |
| **Missing components** | `Section`; figure only if Des supplies a capture |
| **Inspiration** | Tile is **FOUND in Figma** (design-system SoT). **Do not invent** contents. Capture/export for the page is `TODO (Des)` |
| **Facts for Des to draw on** | “Prove it small” plan shape; stack at a glance; exclusion list as *judgment*; Claude Code (phase 1) / Cursor + Figma connector (phase 2) as process tools, not the hero |
| **Layout** | Prose-led; figure once Des exports the tile from Figma |

`TODO (Des):` Planning narrative · Claude/Cloud in her words · primitives vs semantics *for agents* (intent) · capture/export inspirational tile from Figma

---

### 5. Approach & build

| Field | Value |
|---|---|
| **Portfolio spine** | Phased decision — Phase: prove small, then scale |
| **Story beat** | Approach & build |
| **Goal** | Decision thesis: Button end-to-end → scale; **Figma SoT → sync to code** (never reverse). Show work lightly (rejected vs chosen only if Des has real artifacts). Craft over tooling inventory |
| **Existing components** | Optional `Button` as a quiet first-proof specimen |
| **Missing components** | `Section`; optional process figure |
| **Visuals** | Figma library and/or Storybook frames from Visual inventory if chosen |
| **Facts for Des to draw on** | Prove-it-small sequence; pipeline; craft lessons only if Des chooses (appendix) |
| **Layout** | Prose column; section spacing 64/80 |

`TODO (Des):` Approach/build narrative · craft lessons in-body vs appendix · which screens

---

### 6. Agent layer (added later)

| Field | Value |
|---|---|
| **Portfolio spine** | Phased decision — Phase: make the system agent-clear |
| **Story beat** | Agent layer |
| **Goal** | Decision thesis: rules / MUST/NEVER / metadata so AI can use the system correctly — **AI as tool; human checkpoints stay hers**. Not an API reference |
| **Existing components** | None specific (metadata in `src/metadata/` for implementers; page shows the *idea*) |
| **Missing components** | `Section`; optional in-story prompt (§9); end video is §11 |
| **Visuals** | Figma agent-clear rules screens if Des captures them |
| **Facts for Des to draw on** | Metadata schemas; Nav/Footer MUST/NEVER; rules frame L-01–L-22; agents get project knowledge for front-end generation |
| **Layout** | Prose-led; one concrete example beats a long rules list |

`TODO (Des):` Agent-layer narrative · one illustrative rule/metadata example · which Figma rule screens

---

### 7. How the system is used (collab / process in practice)

| Field | Value |
|---|---|
| **Portfolio spine** | Show the work / collaboration & process — how decisions operate day to day |
| **Story beat** | How the system is used |
| **Goal** | Tangible use: (A) Figma agent against library/rules; (B) code prototyping with this React library. What a user needs to do; where **human checkpoints** sit. Not an install README |
| **Existing components** | Optional `Button` / `Tag` as quiet specimens; no invented “wizard” UI |
| **Missing components** | `Section`; step/list pattern if Des wants structured steps — **list as missing, do not invent**; figure/video stills from captures |
| **Usage tracks (Des chooses v1 set)** | See slots below |
| **Layout** | Prose + optional step list + captures; section spacing 64/80. Prefer real captures over generated art |

**Content slots — usage tracks**

| Track | What to explain (Des writes) | In v1? | Capture |
|---|---|---|---|
| **A. Figma agent use** | What the user does: point agent at rules/components; get consistent design artifacts | `TODO (Des):` include? | `TODO (Des):` screen capture herself |
| **B. Code prototyping with this library** | What the user does: import shipped components; build UI that stays on-brand | `TODO (Des):` include? | `TODO (Des):` screen capture herself |
| **Steps** | Ordered “what you need to do” for each included track | `TODO (Des):` step list TBD | — |

`TODO (Des):` Which tracks in v1 · step lists · captures · whether this beat stays standalone or folds tighter into Build/Agent in final layout

---

### 8. Testing / verification (proof of rigor — not the center)

| Field | Value |
|---|---|
| **Portfolio spine** | Evidence / show the work (light) — supports outcomes, does not become the story |
| **Story beat** | Testing / verification |
| **Goal** | Short rigor: Storybook, drift audit → cleanup, reviewed PRs. Evidence over taste — one or two proof points max in-body |
| **Existing components** | Optional `Button` ghost/outline to Storybook or PRs if Des wants |
| **Missing components** | Stats strip — **not in library**; prefer short prose or one light figure |
| **Visuals** | Storybook / Pages screenshots if chosen |
| **Facts for Des to draw on** | Supporting evidence; library PRs awaiting Des merge; **one-prompt landing experiment** below |
| **Layout** | Compact; spacing 48/64 |

`TODO (Des):` How light · one or two proof points · which screenshots · whether to surface the one-prompt result in-body

#### One-prompt test result (recorded)

| Field | Value |
|---|---|
| **Status** | Ran — landing page composed in `fancyfox7-tech/dl-case-study-DS` |
| **Branch** | `experiment/one-prompt` |
| **PR** | [#2](https://github.com/fancyfox7-tech/dl-case-study-DS/pull/2) (open; do not merge for this note) |
| **Install** | `npm install github:fancyfox7-tech/dl-design-system` |

**Prompt used**

> Build a simple landing page in this repo (fancyfox7-tech/dl-case-study-DS) using the DL_ design system.
>
> Install: `npm install github:fancyfox7-tech/dl-design-system`
>
> Requirements:
> - Top navigation
> - Big heading
> - Short text paragraph
> - A few large case study cards
> - Footer
> - Example text throughout
> - Looks good on mobile, tablet, and desktop
>
> Git / PR: work on branch `experiment/one-prompt`; open a pull request when done; do not merge.

**What the agent used from the design system**

- Package stylesheet: `dl-design-system/styles.css`
- Components: `Nav`, `Section`, `CaseStudyCard`, `Button`, `Tag`, `Footer`
- Type / layout utilities from shipped CSS: `text-hero-fira`, `text-hero-bold`, `text-body-lg`, `text-body`, `text-h2`, `text-section-label`, `text-accent`, `text-text`, `col-span-full`
- Agent-readable package docs before compose: `AGENTS.md`, `CLAUDE.md`, `src/metadata/*.json`

**Gaps / workarounds found**

- No `Hero` component — composed with type utilities + local `.hero-*` CSS using token vars
- No `WorkGrid` — local `.card-grid` (1 col mobile / 2 col tablet+)
- Shipped CSS lacks many consumer layout utilities (`gap-y`, responsive `col-span-*`, etc.) — page CSS used `var(--space-*)` / `var(--layout-*)`
- `text-hero-*` utilities omit `font-family` — set via CSS vars on hero intro / punchline
- Footer side padding stays 32px (P-10 / P-11 pending) — left edge misaligned vs page margin; not overridden
- No cover images in the package — demo SVG data URLs on the page

Source notes: project store `internal/one-prompt-landing-notes.md`.

---

### 9. Example prompt (slot) — in-story (optional)

| Field | Value |
|---|---|
| **Goal** | Optional in-body prompt near Agent layer / How-used / Testing. Distinct from the **end video** demo prompt (§11) |
| **Existing components** | Optional `Button` (copy / try) |
| **Missing components** | Prompt / code block |
| **Layout** | Container width; mono-friendly |

`TODO (Des):` Needed in addition to video? · text · framing · CTA · placement

---

### 10. Outcomes / learnings — what stayed / what she’d do differently

| Field | Value |
|---|---|
| **Portfolio spine** | Outcome → Close (**What stayed** · **What I’d do differently**) |
| **Story beat** | Outcomes / learnings |
| **Goal** | Evidence + qualitative shift for hiring managers / design leaders; then candid close — not a victory lap only |
| **Existing components** | Optional `Tag`s / `Button` |
| **Missing components** | None required |
| **Voice note** | First-person ownership; trade-offs named; AI stance = tool + checkpoints |
| **Layout** | Content column; section spacing 64/80 |

**Content slots (Des writes)**

| Slot | Status |
|---|---|
| Outcomes / evidence (what changed) | `TODO (Des)` |
| **What stayed** | `TODO (Des)` |
| **What I’d do differently** | `TODO (Des)` |
| Public “what’s next” (optional) | `TODO (Des)` |

---

### 11. Video (slot) — end of case study · **YES**

| Field | Value |
|---|---|
| **Decision** | **YES** — after Outcomes (§10), before Related (§12) / Footer (§13) |
| **Goal** | Live test: **one prompt** → **strong design deliverable in a single shot**. Closing proof after the spine |
| **Existing components** | None |
| **Missing components** | Video / media embed |
| **Timing** | **Do not** craft/test/record yet. Several runs expected; work comes **after** spine/structure is locked |
| **Layout** | 16:9 in container; no overlays; section spacing 80 |

`TODO (Des):` Demo prompt (later) · recording (later) · source · poster · caption · transcript  
**Not TODO now:** producing, testing, or recording

---

### 12. Related work (optional)

| Field | Value |
|---|---|
| **Goal** | Optional sibling work on this **example** page only if Des wants |
| **Existing components** | `CaseStudyCard` (1–2); `Button` |
| **Missing components** | `WorkGrid` |
| **Layout** | 1-col Mobile; 2-col Tablet/Desktop |

`TODO (Des):` Include? · card data · CTA — or **N/A**

---

### 13. Global chrome — Footer

| Field | Value |
|---|---|
| **Existing components** | `Footer` |
| **Missing components** | Responsive Footer decisions still pending in Figma — do not invent |
| **Layout** | Full width; keep minimal |

`TODO (Des):` Confirm footer on example page

---

## Prompt + video slots (summary)

| Slot | Placement | Status |
|---|---|---|
| In-story prompt (optional) | Near Agent / How-used / Testing | **Open** — `TODO (Des)` |
| **End video** | After Outcomes, before Related/Footer | **YES** — assets `TODO` after spine locked; do not produce/test/record yet |

---

## Missing components (aggregate)

Design in Figma → sync to code. **Do not invent on this branch.**

| Missing piece | Raised by |
|---|---|
| `Hero` | §1 |
| `Section` / `SectionLabel` | Body sections |
| `Mark` (standalone) | §0 |
| Prose / rich text block | Narrative sections |
| Figure / media stills | Visual inventory captures |
| Meta / role strip pattern | §1b — if not composable from `Tag` + type tokens |
| Step / how-to list pattern | §7 usage steps — if Des wants structure beyond prose |
| Inspiration-tile figure | §4 — asset **FOUND in Figma**; export/capture `TODO (Des)` |
| Prompt / code block | §9 |
| Video / media embed | §11 (YES) |
| `HowItem` | If process/usage steps use planned card |
| `WorkGrid` | §12 if related work ships |
| Nav Breakpoint variants + Open to Work | §0 |
| Dimensions / Motion / status tokens in code | Sync PR planned |

---

## Supporting evidence (optional appendix — not primary story)

Des may lift **one light detail** into a section if it serves the UX narrative. Default: keep here or omit from the page.

### Brand encoding (reference only)

Palette, type split, radii, rules — story fuel in §3; not a token catalog on-page.

### Stack & exclusions (reference only)

Stack: Figma, Style Dictionary 4, React 18, Tailwind 3.4, Vite 6, Storybook 8, GitHub, GitHub Pages.  
Excluded: Figma Make, Tokens Studio, Storybook Connect, Chromatic.

### Token architecture (reference only — demoted)

Primitives vs semantic aliases; Light only; Dimensions + Motion; 13 text styles; Style Dictionary pipeline; Figma WEB `var(--token-name)` parity. **Explain the *why* in Planning; do not center the page on this schema.**

### Phase 1 failure log (optional craft proof)

- Button binding crossed semantic layer
- Tailwind CSS variable resolution under Vite (earlier package)
- Figma API free-plan rate limits
- Don’t preview components inside AI chat — standalone page
- Don’t deploy before the layer works
- Plugin API order: append before fill sizing; load font weights; async text styles

### Phase 2 audit snapshot (optional — one “before/after” beat max)

| Check | Result |
|---|---|
| Primitives | 27 / 27 matched |
| Semantic tokens | 25 / 43 matched |
| Hardcoded semantic colors (intentional) | 9 |
| Empty component descriptions | 16 / 18 |
| Code Connect | 0 / 18 |
| Figma-only tokens / text styles missing in code | 15 / 13 |
| Storybook hero type | 56px vs intended 80px |

### PRs (optional links — not a changelog section)

| PR | Summary | Status |
|---|---|---|
| **#1** | Library build, hover terracotta-100, Nav 68 non-sticky, radius aliases, Chromatic removed, Type↔variant docs | **Open — awaiting Des merge** |
| **#2** (on #1) | 13 text styles + utilities (hero 80/88); Figma-only color/radius tokens | **Open — awaiting Des merge** |

### Gaps still owned by Des

- Case study copy (all narrative slots)
- Which problem pains lead Purpose
- Benefits / maintenance wording
- Visual captures (per inventory) — herself vs generate only if opted in
- Inspirational tile capture/export from Figma (tile FOUND; do not invent)
- Dates for phase 1 decisions
- Usage tracks + steps (Figma agent vs code prototype)
- Optional in-story prompt
- End-video demo prompt + recording + poster/caption/transcript (after structure locked)

---

## Questions for Des

### Answered

| # | Topic | Answer |
|---|---|---|
| A1 | Audience | Hiring managers and design leaders |
| A2 | Framing | UX case study — not a tech/token encyclopedia |
| A3 | Story order | Portfolio spine: hero claim → meta/role → problem → phased decisions → collab/use → outcomes + what stayed / differently → end video |
| A3b | Voice | Follow `/cursor/stores/self/internal/portfolio-voice.md` — do not invent Des’s copy |
| A4 | Figma SoT | Sole source of truth; code syncs from Figma |
| A5 | Page scope | Example page in this repo only; no Portfolio-DL-2026 |
| A6 | Testing beat | Proof of rigor; not the center |
| A7 | Inspiration tile | **FOUND in Figma** (design-system SoT); capture/export `TODO (Des)`; **do not invent** |
| A8 | Evidence | Demoted to optional appendix |
| A9 | End video | **YES** — after Outcomes; single-prompt live demo; record after spine locked |
| A10 | Visual strategy | Inventory of candidate sources; Des chooses; captures TBD |

### Still open

1. Hero **split-line claim** + supporting sentence?
2. Meta/role strip: role · scope · year · tags?
3. Nav treatment on this example page?
4. **Which problem pains matter most** in Purpose (inconsistency, handoff, maintenance, interpretation tax) — order and emphasis? · wrong-model reframe wording?
5. Benefits / maintenance: what she wants called out explicitly?
6. Brand section: narrative only vs Figma/Storybook specimens?
7. Planning: Claude/Cloud in her words; when to capture/export the Figma inspirational tile for the page?
8. Craft lessons in-body vs appendix?
9. **Which usage demos in v1** — Figma agent, code prototype, both, or neither yet? Step lists? Where do human checkpoints show?
10. **Which screens she’ll capture herself vs generate** (Grok only if opt-in)?
11. Testing: one or two proof points · Storybook/PR deep-links?
12. Optional in-story prompt in addition to end video?
13. End-video assets **later** (after spine): demo prompt · recording · poster · caption · transcript?
14. Outcomes evidence · **What stayed** · **What I’d do differently** · public “what’s next”?
15. Related `CaseStudyCard`s — include or **N/A**?
16. Terracotta owner per major viewport?
17. Build after merging PR #1/#2 + sync, or start from today’s five shipped components?

---

## Implementation notes (out of scope here)

- No component, token, style, Storybook, or config edits on `case-study-plan`.
- Later: Des builds the page in Cursor from the library — also an agent-readiness test.
- Prefer shipped `Button` / `Tag` / `Nav` / `Footer` / `CaseStudyCard` before new primitives.
- Do not invent inspiration-tile content; export from Figma when Des is ready. Do not block structure on video production.

---

## Checklist before build

- [ ] Story follows portfolio spine (hero claim → meta/role → problem → phased decisions → use/collab → outcomes + what stayed / differently → video)
- [ ] Future copy follows voice guide — no invented Des prose
- [ ] Visual inventory choices made; captures planned (herself vs opt-in generate)
- [ ] Usage tracks for v1 chosen; steps drafted by Des
- [ ] Token/audit/PR detail stays light or in appendix
- [ ] Inspirational tile captured/exported from Figma (FOUND; do not invent)
- [ ] Des answers still-open questions (or N/A)
- [ ] End video: structure locked first; then demo prompt tests + recording
- [ ] Missing components designed in Figma if required, then synced
- [ ] Implementation on a **new** branch from updated `main`; land via PR
- [ ] Never touch Portfolio-DL-2026 / desilazova.com
