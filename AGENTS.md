# Content_Engine

Turns a project (or just an idea) into a 16:9 deck (PDF and page images) plus a storytelling caption, for LinkedIn, X and other socials. Not limited to LinkedIn: never describe it as a LinkedIn-only tool.

This file is for any AI agent or model working in this repo (Codex, Cursor, Gemini CLI, Claude Code and others). Nothing here depends on one vendor.

- **To make a deck:** read [skill/SKILL.md](skill/SKILL.md) and follow it step by step. It tells you which reference files to read at each step and which Node scripts to run (`npm install` in `skill/scripts` first).
- Plan and decisions: [docs/PLAN.md](docs/PLAN.md). Read it before changing direction.
- The skill in `skill/` is the whole product for now: a model-agnostic agent skill. There is no web app; don't build one unless the user decides it is needed (see the plan).

## Rules
- The skill stays model-agnostic: plain Markdown plus Node scripts. Don't add steps that only work with one vendor's tools; describe the action and let each agent use what it has.
- The user's old decks set the quality bar. They are not templates. Never clone them, never ship generic designs.
- Before designing, always ask: "Do you want me to generate the design with my own skill, or do you have a preference?" Then show font specimens before rendering a deck.
- No saved or predefined themes. Every deck's design starts fresh.
- Ask what type of infographic each infographic page should show, and whether the deck's infographics are illustrated (labelled diagrams in code), generated (full pictures from a prompt, labels on top) or a mix of both. Never default silently. Generated pictures are model-drawn SVG by default; an image-model key is optional.
- Every deck is exactly 7 pages: cover, 5 content pages, THANK YOU.
- Sections come from `skill/references/section-library.md`, chosen by what the project context supports.
- Display fonts must be free-license and recorded in `skill/fonts/registry.json`.
- Case 2 (idea-only) decks are labeled as concepts or explainers, never as shipped products.
- Image-generation prompts go to third-party APIs: never put client names, private data or secrets in them. API keys live in git-ignored `.env` files only.
