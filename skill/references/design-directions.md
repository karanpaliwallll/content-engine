# Design directions — the art director

The whole point of this product is that every deck looks like someone designed it on purpose, for this project. Generic is the failure mode. Language models drift toward the same safe choices (Space Grotesk, Inter, navy plus a gradient, rounded cards). This file and `scripts/suggest.mjs` exist to push against that drift.

## Step 1 — Ask: generate it, or your preference?
Before designing anything, ask the user this one question, every time, in these words or close to them:

> **"Do you want me to generate the design with my own skill, or do you have a preference?"**

- **Generate it.** You create 4–6 named directions for this deck from `suggest.mjs` seeds and show specimen cards. If they say "go wild", run `suggest.mjs --wild`, choose the strangest coherent combination, and push it further than feels safe. It still has to be readable.
- **I have a preference.** Either:
  - **A reference:** an image, a PDF, a URL or a Pinterest/Canva/Dribbble link. Read it, then extract its **style DNA**: type category, weight and width, palette relationships, density, grid, texture and one signature move. Translate that DNA into 2–3 variants. Never trace or copy the layout, and never copy the template's text or imagery.
  - **A description:** "dark, technical, a bit retro". Build 2–4 directions that answer it.

There are **no saved or predefined themes**. Every deck's design starts fresh: never offer, reuse or copy a past deck's design, even one the user liked.

## Step 2 — Generate raw material
Run:
```
node scripts/suggest.mjs --count 6 --vibe "<2-4 mood words from the project>"
```
Add `--wild` for go-wild mode. The script returns random seeds: a display/text/mono font, a palette scheme with a base hue, an archetype and a signature move. It skips choices used in the last 5 decks.

Seeds are dice rolls, not orders:
- Keep the ones that click for this project.
- Swap a part that clashes. Any font must come from `fonts/registry.json`.
- Reroll with a new `--seed` if the set is weak.

Make sure the final directions differ from each other on **at least three** of: type category (condensed sans, didone serif, mono, wide, pixel…), ground (light/dark/colour flood), density, grid style and signature move.

## Step 3 — Shape each direction
For each direction, write:
- **Name.** Evocative and specific: "Night Shift Terminal", not "Dark Modern".
- **Why it fits this project.** One line.
- **Type.** Display font (headlines), text font (body), optional mono (labels, code, tags). Two families plus a mono at most.
- **Palette.** 3–5 hex values with roles: ground, ink, accent, muted, optional second accent.
- **Signature move.** One memorable device repeated across every page.
- **Layout attitude.** For example "headline bleeds off the left edge, visuals stack right and overlap", or "strict 12-col swiss grid, everything aligned to baselines".

## Step 4 — Specimen cards ("Should we go with this type of font?")
Build `directions.html` with one `.page` (1456×816) per direction, then render it with `node scripts/render.mjs directions.html --png`.

Each card shows:
- the **real deck title**, set in the display font at real cover scale
- one **real body sentence** from the brief, in the text font at body size
- palette swatches with hex codes
- the signature move applied to a mini page layout
- the direction name and its why-line, small

Show the PNGs to the user (send the files, or give the paths). Then ask: pick one, mix them ("A's fonts with C's colours"), give more options, or make a change. Don't build the full deck until they choose.

## Rules that keep it from looking generic
- **Banned display fonts:** never use the families in `registry.json → banned_display` as headlines. They read as default or template.
- **One idea per page, set big.** Cover titles usually land at 140–260px and page headlines at 64–140px. Body text at 1456px width is 17–22px. Labels are 12–15px.
- **Contrast.** Body text needs at least 4.5:1 contrast against its ground. Check light-on-colour carefully.
- **The signature move appears on every page**, but it varies; it shouldn't be the identical stamp every time.
- **No default look:** no stock gradient blobs, no glassmorphism cards, no rounded-card grids, no emoji icons, no clip-art. If a page could belong to any startup, redo it.
- **No banned patterns,** whatever the reference: sunbursts or rays around a word, decorative badges, big thin numerals beside ruled lists (full list in `infographics.md`). A reference with hand-drawn marks gives you scribbles, circles, arrows and underlines, used sparingly.
- **Screenshots are shown with intent:** framed, cropped to the interesting part, overlapping or tilted, with a callout. Never just pasted in a box.
- **Don't copy the user's past decks.** They show the quality bar (story clarity, hierarchy, density), not the look. If a direction ends up close to one of them, change the type, the ground and the signature move.

## Archetype vocabulary (inspiration, mix freely)
- **Brutalist editorial:** raw grid, huge grotesk, hairlines.
- **Swiss grid:** strict columns, flush-left, red accent.
- **Retro terminal:** phosphor green or amber, scanlines, mono.
- **Engineering blueprint:** blue ground, white linework, dimension marks.
- **Risograph zine:** misregistered two-colour overprint, grain.
- **Neo-brutal stickers:** thick black outlines, flat brights, hard shadows.
- **Fashion magazine cover:** didone serif, masthead, coverlines.
- **Y2K chrome:** metallic gradients on type only, bubbly shapes.
- **Museum placard:** quiet serif, wide margins, catalogue numbers.
- **Transit signage:** pictogram arrows, line colours, station labels.
- **Field manual:** numbered procedures, warning boxes, stencil.
- **Patent drawing:** fig. numbers, leader lines, technical serif.
- **Concert poster:** stacked type, clashing colours, tour dates as the section list.
- **Newspaper front page:** columns, a headline deck, a dateline.
- **Scientific journal:** abstract box, figure captions, small caps.
- **Arcade cabinet:** pixel type, CRT glow, a score as the stats.
- **Constructivist:** diagonal composition, red/black, bold blocks.
- **Pixel OS desktop:** windows, title bars, icons, and dialogs as visuals.
- **Ticket stub:** perforations, serials, an admit-one structure.
- **Lab notebook:** graph paper, handwritten-style notes in mono, tape.

## Writing the chosen direction
When the user approves a direction, write its tokens and CSS to `<deck>/design.css` with a short comment header (name, fonts, palette, signature). After the deck is finished, record it so later decks avoid repeating it (history is never offered back as a theme):
```
node scripts/history.mjs --deck <slug> --display "<font>" --text "<font>" --archetype "<archetype>" --signature "<move>" --palette "#..,#..,#.."
```
