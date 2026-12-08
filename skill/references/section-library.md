# Section library

A deck is exactly 7 pages: a cover, 5 content pages and a closing page. Content pages come from this library, picked by **what the project context can actually support**. A section with nothing real to say is worse than no section: drop it and use one that fits.

## How to pick
1. List the facts you have from the intake: pain, mechanism, data, outputs, UI, alternatives, numbers, failures, lessons, and what's next.
2. For each section below, check its **needs** line. Keep a section only if you have that material, or can generate it honestly (Case 2 concept decks can generate illustrative visuals, but not fake results).
3. Order the pages so they read as a story. Set up the tension (problem, why now), then show the mechanism (how it works, memory, output, interface), then the proof (results, before/after, where others stop), then the meaning (lessons, principles, what's next).
4. Use exactly 5 content pages. When more sections qualify, keep the five that carry the story and fold the rest into a body line or the caption. When fewer have real material, ask the user for the missing facts instead of padding a page.
5. Tell the user what you dropped and what replaced it, with a one-line reason each, when you show the outline.

Each page gets: a **tag** (the section number plus a label, e.g. `02 // HOW IT THINKS`; vary the label wording to fit the project and don't reuse the stock labels every time), a **headline**, a **body**, an optional **list/flow**, **visual(s)**, and a **kicker** (a closing one-liner).

---

## Always
### Cover
- A giant title that fills the page, the brand block from `state/profile.json` top-right, and a one-line subtitle saying what it does. Exact anatomy: `bookends.md`.
- Case 2 decks: add a small honest marker such as "Explainer" or "Field notes".

### Closing — THANK YOU
- A giant "THANK YOU.", the same brand block top-right, and **one concise ending line** (the thesis). Exact anatomy: `bookends.md`.
- No question, CTA or list on this page. A question to readers belongs in the caption.

---

## Tension
### Problem
- **Needs:** a concrete pain plus who feels it.
- **Shape:** the pain told in second person ("You explain the context. You write the prompt…"), then the hidden cost. 3–5 symptoms.
- **Visuals:** the messy "before" (tool sprawl, a spreadsheet, a chat loop), a symptom checklist, a pain diagram.

### Why now
- **Needs:** a real shift, such as a new model capability, a cost drop, a platform change or a behaviour change.
- **Visuals:** a timeline, a then-vs-now pair, a single stat.
- **Skip** if the shift is vague. "AI is changing everything" doesn't count.

### Definition (X is not Y)
- **Needs:** a concept that people misunderstand. Common in Case 2.
- **Shape:** "A skill is not a better prompt." Define it, then show its anatomy.
- **Visuals:** a file tree, an anatomy diagram, a labelled object.

---

## Mechanism
### How it works / architecture
- **Needs:** the steps or components and how data flows between them.
- **Shape:** one sentence on the core idea ("It researches before it reaches out"), then a 4–6 step flow.
- **Visuals:** the real workflow screenshot (n8n, Make, code), or a generated flow diagram.

### Memory / data layer
- **Needs:** a real store, such as a database, vault, tables or files, plus what it keeps and why that matters.
- **Visuals:** table screenshots, a schema, a folder structure.
- **Skip** when the project is stateless. Don't invent a database.

### Output / generation
- **Needs:** what the user actually receives, with an example.
- **Visuals:** an output sample, a before/after record, generated assets.

### Interface
- **Needs:** a UI, dashboard, CLI or bot that someone operates.
- **Shape:** "complex backend, simple experience" — 3–4 labelled capabilities.
- **Visuals:** UI screenshots, or a mock UI in Case 2.

### Tech stack
- **Needs:** the tools are interesting to the audience (builders like this one) or a choice was non-obvious.
- **Visuals:** a logo-free stack diagram (labels, not brand logos), or a "why this, not that" table.

### How to build it (steps)
- **Needs:** a repeatable method. Common in Case 2 and tutorials.
- **Visuals:** a numbered step rail, a terminal session, a checklist.

---

## Proof
### Results / metrics
- **Needs:** real numbers (time saved, leads found, cost, runs). Never invent metrics, in any case. If there are none, use Before vs after or drop this page.
- **Visuals:** a stat block, a small chart, a run log.

### Before vs after
- **Needs:** a clear contrast between the old way and the new way.
- **Visuals:** a split page, crossed-out steps vs a one-click flow.

### Where others stop / competition
- **Needs:** named alternatives and the specific gap each leaves.
- **Shape:** "X does A but not B" lines, ending on the integrated difference.
- **Visuals:** a comparison grid, a coverage matrix. Avoid fake bar charts with made-up numbers.

### X vs Y
- **Needs:** two concepts people confuse (skill vs plugin, agent vs workflow).
- **Visuals:** two cards facing off.

### Use cases
- **Needs:** 3–4 concrete scenarios where it applies.
- **Visuals:** scenario cards.

---

## Meaning
### What broke / lessons
- **Needs:** real failures, pivots or surprises. Very strong for credibility; builders love it.
- **Visuals:** the error message, the v0 vs v1 diagram, a crossed-out plan.

### Principles
- **Needs:** 3–5 rules the builder now follows ("Load the current truth first.").
- **Visuals:** numbered rule cards, a manifesto block.

### What's next / roadmap
- **Needs:** concrete next versions or open questions.
- **Visuals:** a version rail (v1 → v2 → v3).

---

## Typical shapes (starting points, not templates)
- **Automation project with a DB and UI:** Problem → How it works → Memory → Output (or Interface).
- **Stateless tool / script:** Problem → How it works → Output → What broke.
- **Concept explainer (Case 2):** Problem → Definition → How it works → Principles (or How to build it).
- **Experiment / research:** Why now → How it works → Results → What broke.
