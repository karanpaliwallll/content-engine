# Content Engine

**Turns "I built this" (or "I have an idea") into a social post for LinkedIn, X and other platforms: a designed 16:9 deck (PDF and page images) plus a storytelling caption.**

It runs as a [Claude Code](https://claude.com/claude-code) skill. You describe a project or an idea. It interviews you, plans a story from what the project really supports, lets you choose a design, writes the copy, draws the infographics, then renders the PDF and checks every page for layout problems.

<p>
  <img src="decks/loop-engineering/marker-board/pages/page-01.png" width="49%" alt="Loop Engineering cover, Marker Board theme">
  <img src="decks/loop-engineering/pixel-desk/pages/page-01.png" width="49%" alt="Loop Engineering cover, Pixel Desk theme">
  <img src="decks/loop-engineering/marker-board/pages/page-04.png" width="49%" alt="Anatomy of a loop, Marker Board theme">
  <img src="decks/loop-engineering/pixel-desk/pages/page-03.png" width="49%" alt="A loop is a goal with a stop rule, Pixel Desk theme">
</p>

*The Loop Engineering explainer in the two saved themes, Marker Board and Pixel Desk.*

---

## Why
Most carousel tools give you a template and a text box. The result looks like everyone else's post. Content Engine works the other way round:

- **The story fits the project.** Sections come from a library and are picked by what the project's facts support. Nothing is invented: no fake metrics, users or testimonials.
- **The design is chosen, not defaulted.** Every deck starts with real specimen pages: fresh directions, your own reference image, "go wild", or a saved theme you liked before.
- **The house rules hold on every deck.** Giant bookend pages, a brand block on the cover and closing page only, a mix of text, structured and illustrated pages, banned "AI slop" patterns, and no overlapping elements.
- **Short by design.** Every deck is exactly 6 pages: cover, 4 content pages, THANK YOU.

## Two cases
| | input | output |
|---|---|---|
| **Case 1: a project** | context, a README or repo, screenshots | the build story, with each screenshot placed on the page it proves (or redrawn as a diagram) |
| **Case 2: an idea** | a topic | a project-style explainer with drawn infographics, clearly labelled as an explainer or concept |

## How a deck gets made
```
intake ─→ outline ─→ design direction ─→ copy ─→ build ─→ render + QA ─→ deliver
           (you approve)  (you choose)                    (overflow, collisions,
                                                            sparse boxes, fonts)
```
1. **Intake.** It reads what you give it and asks only for what's missing: pain, mechanism, outputs, results, what broke, thesis.
2. **Outline.** Four content pages, each tagged text-led, structured (table, cycle, flow rail…) or illustrated.
3. **Design.** Saved themes first, then fresh specimens built from random seeds that avoid recent decks.
4. **Copy.** Written in the owner's voice (`skill/references/voice-guide.md`): contrast hooks, short lines, no buzzwords.
5. **Build.** Hand-composed HTML pages with named slots, so any page can be edited later.
6. **Render + QA.** Headless Chrome renders the PDF and PNGs. `render.mjs` flags overflow, collisions and sparse boxes, then every page is checked by eye.
7. **Deliver.** `deck.pdf`, `caption.md`, and a `spec.json` record of every page.

## Setup
Needs **Node 18+** and **Chrome or Edge** installed. Set `CE_BROWSER` to use another Chromium-based browser.

```bash
git clone https://github.com/karanpaliwallll/content-engine.git
cd content-engine/skill/scripts && npm install
```

Install the skill by linking `skill/` into your Claude Code skills folder:

```powershell
# Windows
New-Item -ItemType Junction -Path "$HOME\.claude\skills\content-engine" -Target "<path-to-repo>\skill"
```
```bash
# macOS / Linux
ln -s "<path-to-repo>/skill" ~/.claude/skills/content-engine
```

Edit `skill/state/profile.json` with your own name, brand block and contact line before your first deck.

## Usage
In Claude Code, from the repo folder:

```
/content-engine
```

Then describe your project or idea. You can name a saved theme upfront: *"a deck on prompt caching, in Marker Board"*.

Each deck lands in `decks/<slug>/` with its brief, outline, design CSS, HTML, `deck.pdf`, page PNGs, `qa.json`, `caption.md` and `spec.json`.

## Saved themes
Designs worth keeping live in `skill/themes/`, with preview pages, fonts, palette and a shared component kit. The skill offers them before fresh directions. Say *"save this design"* after a deck to add a new one.

| theme | look | fonts |
|---|---|---|
| **Pixel Desk** | graph paper, black + mustard, diagrams as little OS windows with hard shadows | Pixelify Sans · Hanken Grotesk · Patrick Hand |
| **Marker Board** | cobalt blue, cream cards with tape, yellow hand-drawn marker arrows | Big Shoulders Display · Familjen Grotesk · Caveat |

```bash
node skill/scripts/theme.mjs list
node skill/scripts/theme.mjs use marker-board decks/my-deck
node skill/scripts/theme.mjs save my-theme decks/my-deck --name "My Theme"
```

## Repo layout
```
skill/
  SKILL.md                 the workflow Claude follows
  references/              section library, design directions, bookends, infographics,
                           layout primitives, voice guide
  fonts/registry.json      the only fonts allowed (all free-license: OFL / ITF FFL)
  assets/                  base.css (page geometry), fit.js (auto-fit headlines)
  scripts/                 render.mjs, suggest.mjs, history.mjs, theme.mjs, fonts-check.mjs
  state/                   profile.json (owner + brand block), design-history.json
  themes/                  saved themes + shared component kit + example deck
decks/                     finished decks (Loop Engineering, Context Engineering)
docs/PLAN.md               decisions and roadmap
```

## Scripts
| script | does |
|---|---|
| `render.mjs <deck.html>` | HTML → PDF + page PNGs + `qa.json`; exit code 2 means layout problems |
| `suggest.mjs --count 6 --vibe "..."` | random design seeds (fonts, palette, archetype, signature move) that avoid recent decks |
| `history.mjs` | records a finished deck's design so it isn't repeated |
| `theme.mjs` | list, use and save saved themes |
| `fonts-check.mjs` | confirms every font in the registry loads |

## Roadmap
- **Phase 0 (now):** the Claude Code skill.
- **Phase 1:** a web app on the same engine (Next.js, Supabase, Claude API, a Playwright render worker): interview → outline → specimen picker → editor → PDF + caption.
- **Phase 2:** brand kits, a gallery of directions, PPTX export, direct posting to LinkedIn, X and other socials.

See [docs/PLAN.md](docs/PLAN.md) for the reasoning.

## Fonts
All fonts load at render time from Google Fonts or Fontshare and are free-license (SIL OFL or the ITF Free Font License). Nothing is bundled. Check `skill/fonts/registry.json` for each licence.

## License
[MIT](LICENSE) © 2026 Karan Paliwal. The MIT license covers the code and skill files. Fonts keep their own licences (see above).

---

Designed & architected by **Karan Paliwal** · [linkedin.com/in/karanpaliwalll](https://linkedin.com/in/karanpaliwalll)
