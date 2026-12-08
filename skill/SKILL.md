---
name: content-engine
description: Turn a project, automation, build or idea into a designed, story-driven social post (LinkedIn, X and other platforms), meaning a 16:9 deck (PDF plus page images) and a storytelling caption. Interviews the user, plans sections from what the project actually supports, asks what kind of template they want, shows unique font and design specimens, writes the copy in the user's voice, explains the work with a deliberate mix of text-led pages, structured diagrams and illustrated infographics, and renders a QA-checked PDF. Use this whenever someone wants to present, showcase, post, document or "make slides / a carousel / a case study / a portfolio piece" about something they built (or an idea they want to explain), even if they don't say "deck" or "PDF".
---

# Content Engine

Turns "I built this" (or "I have an idea") into a social post for LinkedIn, X and other platforms: a 16:9 deck (1456×816 per page, exported as a PDF and as page images) plus a caption. People should stop and read it because it looks deliberately designed and explains the work clearly.

Two cases:
- **Case 1 — project.** The user has context and maybe screenshots. Tell the story of what they built, and decide which page each screenshot belongs on (or redraw it as a diagram).
- **Case 2 — idea.** No project yet, just a topic or concept. Make a project-style explainer, work out which pages need an illustrated infographic, and label it honestly as a concept or explainer.

The things that make this worth using, and that you must protect:
1. **The story fits the project.** Sections are chosen from what the context really supports.
2. **The design is unique.** The user chooses a direction (fresh specimens or their own reference) before you build.
3. **The owner's house rules hold on every deck.** These live in `state/profile.json` plus the bookend and infographic references: the bookend pages (giant cover title, giant THANK YOU), the brand block on those two pages only, a mixed page plan, no banned slop patterns, and no collisions.

## Files in this skill
`<skill>` = the folder holding this SKILL.md.

| file | read it when |
|---|---|
| `state/profile.json` | at the start of every run: owner, brand block, closing-page rule |
| `references/section-library.md` | planning the outline (step 2) |
| `references/design-directions.md` | the design step (step 3) |
| `references/bookends.md` | building the cover and the closing page (step 5) |
| `references/infographics.md` | planning the page mix (step 2) and designing every visual (step 5); lists the banned patterns |
| `references/layout-primitives.md` | building pages (steps 3 and 5) |
| `references/voice-guide.md` | writing any copy (step 4) |
| `fonts/registry.json` | choosing fonts; only these families are allowed |
| `assets/base.css`, `assets/fit.js` | included in every HTML you render |
| `scripts/suggest.mjs` | random design seeds that avoid recent decks |
| `scripts/render.mjs` | HTML → PDF + PNG pages + QA report (overflow, collisions, empty boxes, fonts) |
| `scripts/history.mjs` | record a finished deck's design |
| `themes/` (+ `themes/README.md`) | saved themes the owner liked; offered first in step 3 |
| `scripts/theme.mjs` | `list` saved themes, `use` one in a deck, `save` a deck's design as a new theme |
| `scripts/fonts-check.mjs` | after editing the font registry |

**First run:** if `<skill>/scripts/node_modules` is missing, run `npm install` in `<skill>/scripts`. Rendering uses the installed Chrome or Edge; set `CE_BROWSER` to point at another Chromium-based browser if needed.

## Workspace
Put each deck in `decks/<slug>/` under the current working directory:
```
brief.md        what you learned in the intake
outline.md      approved section plan
directions.html specimen sheet  → directions/pages/ PNGs
design.css      the chosen design system
deck.html       the deck
deck.pdf        the deliverable
caption.md      the post caption
spec.json       page-by-page content record (see below)
assets/         copied screenshots and images
```

## The flow
Work through these steps in order. Steps 2 and 3 end in a user decision: wait for it before moving on, because redoing a whole deck costs far more than one question.

### 1. Intake
- **Read `state/profile.json`.** It holds the owner's name, brand block and closing-page rule. Don't ask for a byline when the profile has one. If the profile is missing or empty, ask once and save the answer there.
- **Work out the case.** Case 1 if they have a real project; Case 2 if they have only an idea or topic.
- **Gather what's already there.** Read what they gave you first (pasted text, READMEs, repo paths, screenshots, links), then ask **only for what's missing**, in one batch:
  - what it is
  - who it's for
  - the pain
  - how it works
  - what it stores
  - what it outputs
  - the interface
  - alternatives
  - real results
  - what broke
  - what's next
  - the one-line thesis
- **Voice.** Use the profile's voice. If the user offers 2–3 of their own posts, learn their voice from those.
- **Look at every screenshot.** Open each image, note what it shows and the real names in it (nodes, fields, steps), and which section it could prove.

Write `brief.md`.

### 2. Outline → user approves
- Read `references/section-library.md` and pick sections from the facts in the brief.
- Read the page-mix rules in `references/infographics.md`. Give every inner page a kind: **text-led**, **structured** (say which form) or **illustrated** (say what it shows and where the image comes from). Not every page gets a visual.
- Plan exactly **5 content pages** (7 pages in total with the two bookends). Pick the five sections that carry the story; fold anything else into a page's body or the caption. If the brief is thin, ask for more facts or use an honest Case 1 section (what broke, principles, what's next) rather than padding a page.
- Show the outline: cover, then each page as `NN // LABEL — headline idea — kind: visual idea`, then the THANK YOU closing page with its ending line.
- Add a short note on what you dropped and what replaced it.
- Ask the user to approve or adjust, then save `outline.md`.

### 3. Design direction → user chooses
Read `references/design-directions.md`, then:
0. **Saved themes first.** Run `node <skill>/scripts/theme.mjs list`. If the user already named a saved theme ("do it in Marker Board"), use it and skip to step 9 with `theme.mjs use`. Otherwise show each saved theme's preview PNGs (send the files) as the first options of the template question.
1. **Ask what kind of template they want:** a saved theme (by name), fresh directions, a reference of their own, "go wild", or a description. If they pick a saved theme: `node <skill>/scripts/theme.mjs use <theme> decks/<slug>`, apply any tweak they ask for in the deck's `design.css`, and go to step 4. The previews count as the specimens.
2. **Get seeds:** run `node <skill>/scripts/suggest.mjs --count 6 --vibe "<mood words>"` (add `--wild` for go-wild mode). Skip this when the user gave a reference.
3. **Shape the directions.** With a reference, make 2–3 font/treatment variants of that reference's style; otherwise make 4–6 distinct directions.
4. **Build the specimens.** Build `directions.html` with one specimen card per direction: the **cover bookend** at real scale (giant title, brand block, subtitle) plus a small sample of an inner-page diagram.
5. **Render:** `node <skill>/scripts/render.mjs decks/<slug>/directions.html --png --out decks/<slug>/directions`. The separate output folder keeps the specimen images from being overwritten by the deck's pages later.
6. **Look at the PNGs yourself** and fix anything ugly or broken.
7. **Show them to the user** (send the files if you can, otherwise give the paths).
8. **Ask:** "Which direction, and should we go with this type of font?" Mixing and asking for more are both fine.
9. **Write `design.css`** for the chosen direction.

### 4. Copy
Read `references/voice-guide.md`. Write every page's slots (tag, headline, body, list, kicker), the cover subtitle, the closing ending line and the caption. Then reread it all as a skeptical reader scrolling their feed:
- Does each page say one thing?
- Is every claim true to the brief?
- Are any buzzwords left?

### 5. Build the deck
Read `references/bookends.md`, `references/infographics.md` and `references/layout-primitives.md`, then compose `deck.html`.

**Bookends:**
- **Page 1 is the cover bookend:** a giant title that fills the page, the brand block top-right, and one subtitle line.
- **The last page is the THANK YOU bookend:** a giant "THANK YOU.", the brand block top-right, and one concise ending line.
- Both are styled in the chosen theme or reference.

**Inner pages:**
- No owner name in the header. Use the section tag (top-right), the folio (bottom-left) and the kicker (bottom-right).
- Build each page as the kind the outline gave it: text-led, structured or illustrated. Each is its own composition using the direction's signature move; don't reuse one layout for every page.
- Illustrated infographics are drawn as inline SVG in the palette by default. Web images need a reuse licence, recorded in `spec.json`. Real screenshots go in `assets/`.
- **Never draw the banned patterns** in `references/infographics.md` (sunbursts or rays around a word, big thin numerals beside ruled lists, badges, emoji icons), whatever the reference.
- Every content element gets a `data-slot`; headlines get `data-fit`. Mark infographic shapes and markers with `data-solid` so QA can check spacing.

### 6. Render and QA
Run `node <skill>/scripts/render.mjs decks/<slug>/deck.html`. It writes `deck.pdf`, `pages/page-NN.png` and `qa.json`; exit code 2 means problems.
- **Fix every reported problem:**
  - overflow, off-page, fit-min
  - **collision:** text, shapes or markers overlapping or touching
  - **sparse:** a box much bigger than its content
  - missing image, failed font
- **Then open each page PNG and check it by eye** for anything the script can't see:
  - uneven sibling boxes
  - cramped or touching elements
  - unreadable contrast
  - orphan words
  - arrows pointing at nothing
  - generic-looking pages and any banned pattern
  - a visual on every page (the mix should breathe)
  - bookends that don't fill the page
- **Fix and re-render until clean.** This pass is what separates a designed deck from a generated one, so don't skip it.

### 7. Deliver
- Give the user `deck.pdf` and `caption.md`. Send the files if a file tool exists, and give the paths either way.
- Write `spec.json`.
- Record the design: `node <skill>/scripts/history.mjs --deck <slug> --display ... --text ... --archetype ... --signature ... --palette ...`.
- Offer targeted revisions ("change page 3's infographic", "punchier headlines", "try the darker palette"). Make the edit in place via slots, then re-render.
- **If the user says to save or store the design**, save it as a theme: `node <skill>/scripts/theme.mjs save <theme-slug> decks/<slug> --name "..."`, then follow `themes/README.md`. Tell them its name. Next time it will be offered in step 3, or they can ask for it by name.

## spec.json
A plain record so the deck can be rebuilt or edited later (the SaaS editor will read this shape):
```json
{
  "slug": "lead-gen-in-a-box",
  "case": 1,
  "direction": { "name": "Night Shift Terminal", "display": "VT323", "text": "Switzer", "mono": "JetBrains Mono",
                 "palette": { "ground": "#0b0f0c", "ink": "#d8f5d0", "accent": "#39ff88" }, "signature": "scanline glow on diagram strokes" },
  "pages": [
    { "n": 1, "section": "cover", "slots": { "title": "...", "subtitle": "...", "brand": "profile" } },
    { "n": 2, "section": "problem", "slots": { "tag": "01 // THE LEAK", "headline": "...", "body": "...", "kicker": "...", "visual-1": "infographic: leaky funnel, 4 stages" } },
    { "n": 8, "section": "closing", "slots": { "title": "THANK YOU.", "ending": "...", "brand": "profile" } }
  ],
  "caption": "caption.md"
}
```

## Ground rules
- **The user's earlier decks are a quality bar, not a template.** Match their clarity and density. Exception: the two bookend pages follow the owner's fixed format (see `references/bookends.md`).
- **Never invent results, metrics, users or testimonials.** Case 2 infographics illustrate an idea and are labelled that way.
- **Fonts come only from `fonts/registry.json`,** and the display font is never one of its `banned_display`.
- **Every deck is exactly 7 pages: the cover (introduction), 5 content pages and the THANK YOU page.** Never more, never fewer, and don't ask. Cut or merge sections until it fits, and fill all five with real material.
