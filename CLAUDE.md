# Content_Engine

Turns a project (or just an idea) into a 16:9 deck (PDF and page images) plus a storytelling caption, for LinkedIn, X and other socials. Not limited to LinkedIn: never describe it as a LinkedIn-only tool.

- Plan and decisions: [docs/PLAN.md](docs/PLAN.md). Read it before changing direction.
- Supermemory space: `Content_Engine`.
- Phase 0 lives in `skill/`, a Claude Code skill. The SaaS (Phase 1) reuses the same engine.

## Rules
- The user's old decks set the quality bar. They are not templates. Never clone them, never ship generic designs.
- Always ask for a template preference and show font specimens before rendering a deck. Saved themes (`skill/themes/`, previews included) are offered first; their previews count as specimens.
- Every deck is exactly 6 pages: cover, 4 content pages, THANK YOU.
- Sections come from `skill/references/section-library.md`, chosen by what the project context supports.
- Display fonts must be free-license and recorded in `skill/fonts/registry.json`.
- Case 2 (idea-only) decks are labeled as concepts or explainers, never as shipped products.
