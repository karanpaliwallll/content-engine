# Content_Engine — Plan (the conclusions)

Decided on 2026-12-07. This is the core of the planning conversation, not all of it.

## What we're building
A system that turns a builder's project, or just an idea, into a social post for LinkedIn, X and other platforms: a multi-page **16:9 deck (1456×816; PDF plus page images)** plus a **storytelling caption**. LinkedIn is where we are refining it first, but it is not the limit.

- **Case 1 — real project.** The user brings context and real screenshots. The system writes the story and lays the screenshots out with intent.
- **Case 2 — idea or topic only.** The system turns the idea into a project-style explainer and generates its own visuals (HTML mock UIs, captured as images). The deck is labeled honestly as a concept or explainer.

Karan's earlier hand-made decks (Lead Gen in a Box, Model Agnostic AI-OS, Content Engine V1, The Art of Building Skills) set the **quality bar**. They are not templates. Output must never clone them and never look generic.

## Key decisions
1. **Skill first, then SaaS, from one engine.**
   - Phase 0 is a Claude Code skill in this repo. It runs on Karan's subscription at no extra cost.
   - Phase 1 is a web app wrapping the same engine.
   - A SaaS does not depend on the Claude subscription. It uses a pay-per-use API key, billed separately.
2. **We own the format.** JSON deck spec → HTML/CSS → PDF via headless Chromium (Playwright).
   - No Canva or Figma at the core. Canva autofill needs brand templates and paid/Enterprise plans. Figma's REST API can't write designs.
   - PPTX/Canva export may come later, only as an exit door.
3. **Sections are chosen by context, from a library** (`skill/references/section-library.md`).
   - Sections the project doesn't support are swapped for ones it does.
   - Cover and closing pages are always included.
   - The user approves the outline before anything is written.
4. **Design is unique every time** (`skill/references/design-directions.md`).
   - Always ask what kind of template the user wants: 4–6 fresh named directions, a reference upload, or "go wild".
   - Show **specimen cards** (real title, font pairing, palette) and ask before committing to a font.
   - Fonts come from Google Fonts or free-license foundries. Inter, Roboto and Arial are never used as display type.
   - Every direction has one **signature move**.
   - `design-history.json` stops fonts, palettes and moves from repeating across decks.
5. **Layouts are built from primitives with named slots**, so generated designs stay editable.
6. **Copy follows a voice guide** (`skill/references/voice-guide.md`).
   - Karan's voice: a contrast hook, the problem told to "you", then "So I built X", arrow flows, three-beat fragments, and an ending on a thesis or a question.
   - No CTA, no hashtags, no buzzwords.

## Engine stages
Intake interview → story planner → design direction (art director) → copywriter → visuals → renderer (auto-fit + visual QA) → editor (SaaS only).

## Roadmap
- **Phase 0 — Skill (now).** `skill/` in this repo: SKILL.md, references, font registry, render scripts, design history.
- **Phase 1 — Web MVP.**
  - Stack: Next.js + TypeScript, Supabase (auth, Postgres, storage), the Claude API, and a Playwright render worker on a container host.
  - Flow: interview → outline → specimen picker → preview → structured editor → PDF + caption.
- **Phase 2 — Product.** Payments (Stripe/Razorpay), a gallery of directions, brand kits, PPTX export, and direct posting to LinkedIn, X and other socials.

## Risks
- Generic output.
- Creative freedom vs. editability.
- Text fitting and font loading in headless Chromium.
- Font licensing at scale.
- Cost per deck (measure it in Phase 0).
- A crowded carousel-tool market (Taplio, Supergrow, LinkDeckAI, Gamma). Our angle: unique, story-first project case studies for builders.

## Done means (Phase 0)
- **Case 1:** the Lead Gen project, from a short brief plus its screenshots.
  - The outline fits the context.
  - Three specimen directions are clearly different from each other and from the original.
  - The final PDF has no overflow.
- **Case 2:** a new topic with no screenshots gets generated visuals that match the chosen direction.
- **Repeat runs:** two runs on the same project give different fonts, palette and signature move.
