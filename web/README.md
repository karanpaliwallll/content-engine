# Content Engine: web app

The SaaS-style interface for Content Engine: landing page, studio dashboard, deck viewer and the new-deck flow. It runs on localhost only and reads decks straight from `../decks`.

```
npm install
npm run dev
```

Then open http://127.0.0.1:3100. The server binds to 127.0.0.1, so it isn't reachable from other machines.

- `/` landing page. Its showcase lists explainer decks only; project decks (which can involve clients) stay in the studio.
- `/studio` your decks, `/studio/decks/<slug>` a deck's pages, caption, design and PDF.
- `/studio/new` the brief. Generate creates `decks/<slug>/` (brief + uploaded screenshots) and starts a run.
- `/studio/runs/<slug>` the live run: progress, what the engine is doing, its questions, and your replies. Outline, design specimens, pages and caption show up as the engine writes them.
- `/studio/settings` engine status, folders and profile.

## How generation works
Generation runs the skill (`skill/SKILL.md`) through Claude Code on this machine, signed in to your own subscription: no API key. Each step that needs your decision ends a turn; your reply resumes the same Claude Code session (`claude -p --resume`). Run state lives in `web/.runs/` (git-ignored).

- Sign the CLI in once: `claude auth login`. The sidebar shows whether it's signed in.
- The agent runs with a fixed tool list (read, write and edit files, web search, `node`/`npm` for the skill's scripts) and no permission prompts.
- The run API only accepts requests from this app's own pages on localhost, so other websites can't start runs.
- If the app restarts mid-run, the run shows as interrupted; send a message to carry on.

Set `CONTENT_ENGINE_ROOT` to point the app at a different repo folder.
