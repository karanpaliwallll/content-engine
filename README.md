# Content Engine

**Turns "I built this" (or "I have an idea") into a social post for LinkedIn, X and other platforms: a designed 16:9 deck (PDF and page images) plus a storytelling caption.**

It is a **model-agnostic agent skill**: plain Markdown instructions plus Node scripts, so it runs with any model or agent that can read files and run shell commands (Claude Code, Codex, Gemini CLI, Cursor, or your own agent on any model API). You describe a project or an idea. It interviews you, plans a story from what the project really supports, generates a design or follows your preference, writes the copy, makes the infographics (illustrated, generated, or a mix of both: your call), then renders the PDF and checks every page for layout problems.

<p>
  <img src="decks/loop-engineering/marker-board/pages/page-01.png" width="49%" alt="Loop Engineering cover, cobalt marker design">
  <img src="decks/loop-engineering/pixel-desk/pages/page-01.png" width="49%" alt="Loop Engineering cover, graph-paper pixel design">
  <img src="decks/loop-engineering/marker-board/pages/page-04.png" width="49%" alt="Anatomy of a loop, cobalt marker design">
  <img src="decks/loop-engineering/pixel-desk/pages/page-03.png" width="49%" alt="A loop is a goal with a stop rule, graph-paper pixel design">
</p>

*Example output: the same Loop Engineering explainer in two different designs the skill generated. Every deck gets a fresh design; nothing is reused or saved as a theme.*

---

## Why
Most carousel tools give you a template and a text box. The result looks like everyone else's post. Content Engine works the other way round:

- **The story fits the project.** Sections come from a library and are picked by what the project's facts support. Nothing is invented: no fake metrics, users or testimonials.
- **The design is chosen, not defaulted.** Every deck starts by asking: *"Do you want me to generate the design with my own skill, or do you have a preference?"* Then you see real specimen pages: fresh directions, or variants of your own reference or description. There are no saved or predefined themes.
- **Infographics your way.** Each infographic is a labelled diagram drawn in code, a full picture generated from a prompt, or the deck mixes both. You choose; no image-model key needed.
- **Any model, any agent.** Plain Markdown plus Node scripts. Nothing depends on one vendor.
- **The house rules hold on every deck.** Giant bookend pages, a brand block on the cover and closing page only, a mix of text-led, structured and infographic pages, banned "AI slop" patterns, and no overlapping elements.
- **Short by design.** Every deck is exactly 7 pages: cover, 5 content pages, THANK YOU.

## Two cases
| | input | output |
|---|---|---|
| **Case 1: a project** | context, a README or repo, screenshots | the build story, with each screenshot placed on the page it proves (or redrawn as a diagram) |
| **Case 2: an idea** | a topic | a project-style explainer with illustrated or generated infographics (or a mix), clearly labelled as an explainer or concept |

## How a deck gets made
```
1 intake → 2 outline + infographics → 3 design → 4 copy → 5 build → 6 render + QA → 7 deliver
                 ▲                         ▲                          ↺ fix until clean
            you approve               you choose
```
1. **Intake.** It reads what you give it (notes, a README, an SOP, screenshots) and asks only for what's missing: pain, mechanism, outputs, results, what broke, thesis.
2. **Outline + infographics.** Five content pages, each tagged text-led, structured (table, cycle, flow rail…) or infographic. You approve it, and answer the infographic questions below.
3. **Design.** You choose: the skill generates fresh directions, or it follows your reference or description. You see real specimen pages before anything is built.
4. **Copy.** Written in the owner's voice (`skill/references/voice-guide.md`): contrast hooks, short lines, no buzzwords.
5. **Build.** Hand-composed HTML pages with named slots, so any page can be edited later.
6. **Render + QA.** Headless Chrome renders the PDF and PNGs. `render.mjs` flags overflow, collisions, sparse boxes and failed fonts, then every page is checked by eye. It loops until clean.
7. **Deliver.** `deck.pdf`, the page PNGs, `caption.md`, and a `spec.json` record of every page.

## What it asks you
The page count is never asked: it is always 7. These are:

| when | question | your options |
|---|---|---|
| outline | **What type of infographic?** (per infographic page) | one of 2–3 ideas it suggests for that page, or your own |
| outline | **Illustrated, generated, or a mix?** (for the deck) | **illustrated:** labelled diagrams drawn in code, exact and crisp · **generated:** full pictures (a scene, an object, a metaphor) made from a styled prompt, labels laid on top · **mix:** some of each, split page by page (processes → diagrams, scenes → pictures), and you can swap any page |
| design | **"Do you want me to generate the design with my own skill, or do you have a preference?"** | **generate it:** 4–6 fresh directions (or "go wild") · **preference:** a reference (image, PDF, Pinterest/Dribbble/Canva link) or a description |
| design | **Which direction, and this type of font?** | pick one, mix two, or ask for more |

You can also ask to see both versions of an infographic page side by side before deciding.

### The same page, both ways
<p>
  <img src="docs/examples/infographic-modes/pages/page-01.png" width="49%" alt="Illustrated: a labelled flow diagram from inputs to story, design and QA to seven page tiles">
  <img src="docs/examples/infographic-modes/pages/page-02.png" width="49%" alt="Generated: notes tumble into a print machine that fans out seven slide cards, labels on top">
</p>

*Left: **illustrated**, a labelled diagram drawn in code. Right: **generated**, a picture the model drew from [a styled prompt](docs/examples/infographic-modes/gen/how-it-works.prompt.md), with the labels laid on top in HTML. No image API was used. In a **mix** deck, both kinds sit side by side. Source: [docs/examples/infographic-modes](docs/examples/infographic-modes/).*

## Setup
Needs **Node 18+** and **Chrome or Edge** installed. Set `CE_BROWSER` to use another Chromium-based browser.

```bash
git clone https://github.com/karanpaliwallll/content-engine.git
cd content-engine/skill/scripts && npm install
```

Edit `skill/state/profile.json` with your own name, brand block and contact line before your first deck.

**Generated infographics need no key.** The model draws each picture itself as clean vector art from a styled prompt, in the deck's palette.

**Optional, for painterly or textured pictures:** put an image-model key in `skill/.env` (git-ignored). Either works:
```
GEMINI_API_KEY=...
OPENAI_API_KEY=...
```
You can also use your agent's own image tool, or run the prompt in any image generator yourself.

## Use it with any model
The skill is `skill/SKILL.md` plus the files it points to. Nothing in it depends on one vendor.

- **Agents that load skill folders** (for example Claude Code): link `skill/` into the agent's skills folder.
  ```powershell
  # Windows, Claude Code
  New-Item -ItemType Junction -Path "$HOME\.claude\skills\content-engine" -Target "<path-to-repo>\skill"
  ```
  ```bash
  # macOS / Linux, Claude Code
  ln -s "<path-to-repo>/skill" ~/.claude/skills/content-engine
  ```
- **Agents that read `AGENTS.md`** (Codex, Cursor, Gemini CLI with `AGENTS.md` set as its context file, and others): open the repo folder. `AGENTS.md` points the agent to the skill.
- **Any other agent or model:** tell it *"Read skill/SKILL.md and follow it to make a deck about …"*. It needs file access and a shell to run the Node scripts.

## Usage
Open the repo folder in your agent and describe your project or idea (in Claude Code you can also type `/content-engine`).

Each deck lands in `decks/<slug>/` with its brief, outline, design CSS, HTML, `deck.pdf`, page PNGs, `qa.json`, `caption.md` and `spec.json`. Generated pictures and their prompts go in `decks/<slug>/assets/gen/`.

Keep client work out of a public repo: add its deck folder to `.gitignore`. Image prompts sent to an image API should never name a client.

## Repo layout
```
skill/
  SKILL.md                 the workflow the agent follows (any model)
  references/              section library, design directions, bookends, infographics,
                           generated infographics, layout primitives, voice guide
  fonts/registry.json      the only fonts allowed (all free-license: OFL / ITF FFL)
  assets/                  base.css (page geometry), fit.js (auto-fit headlines)
  scripts/                 render.mjs, suggest.mjs, imagegen.mjs, history.mjs, fonts-check.mjs
  state/                   profile.json (owner + brand block), design-history.json
decks/                     example decks (Loop Engineering, Context Engineering)
AGENTS.md                  points any agent to the skill
docs/PLAN.md               decisions and roadmap
docs/examples/             the illustrated vs generated example page
```

## Scripts
| script | does |
|---|---|
| `render.mjs <deck.html>` | HTML → PDF + page PNGs + `qa.json`; exit code 2 means layout problems |
| `suggest.mjs --count 6 --vibe "..."` | random design seeds (fonts, palette, archetype, signature move) that avoid recent decks |
| `imagegen.mjs --prompt-file p.md --out img.png` | optional: generates an infographic with Gemini or OpenAI image models (key in `.env`) |
| `history.mjs` | records a finished deck's design so it isn't repeated |
| `fonts-check.mjs` | confirms every font in the registry loads |

## Roadmap
- **Phase 0 (now):** the model-agnostic skill.
- **Phase 1:** a web app on the same engine (Next.js, Supabase, a swappable model API, a Playwright render worker): interview → outline → specimen picker → editor → PDF + caption.
- **Phase 2:** brand kits, PPTX export, direct posting to LinkedIn, X and other socials.

See [docs/PLAN.md](docs/PLAN.md) for the reasoning.

## Fonts
All fonts load at render time from Google Fonts or Fontshare and are free-license (SIL OFL or the ITF Free Font License). Nothing is bundled. Check `skill/fonts/registry.json` for each licence.

## License
[MIT](LICENSE) © 2026 Karan Paliwal. The MIT license covers the code and skill files. Fonts keep their own licences (see above).

---

Designed & architected by **Karan Paliwal** · [linkedin.com/in/karanpaliwalll](https://linkedin.com/in/karanpaliwalll)
