# Brief — Context Engineering

- **Case:** 2. A concept explainer, not a product. The cover carries an honest marker ("Field notes" / "Explainer").
- **Byline:** By Karan Paliwal
- **Voice:** Karan's LinkedIn storytelling (default voice guide).
- **Audience:** builders who use AI agents, and people who still think better prompts are the fix.

## Core idea
Prompt engineering asks *how to phrase the ask*. Context engineering asks *what the model should see* at each step: instructions, memory, retrieved knowledge, tool results, history. Most "the AI got dumb" moments are context failures, not model failures.

## Facts to use (checked against sources)
- **Context rot:** model quality drops as the context grows longer, noisier or less relevant.
- **Four failure modes** (Drew Breunig's taxonomy):
  - **Poisoning:** an error or hallucination enters the context and keeps getting reused.
  - **Distraction:** the context grows so long that the model over-focuses on it.
  - **Confusion:** irrelevant information or tools get used anyway.
  - **Clash:** parts of the context contradict each other.
- **Four strategies** (Lance Martin's framing):
  - **Write:** save it outside the window, in notes, memory or files.
  - **Select:** pull in only what the step needs.
  - **Compress:** summarize or trim.
  - **Isolate:** split the work across sub-agents or separate contexts.

## Karan's own grounding (real work, may be referenced honestly)
- **Model Agnostic AI-OS v1:** agents read a short brief, the project status and the active handoff first, and pull older history only when needed. That is *select* + *write*.
- **The Art of Building Skills:** progressive disclosure. The agent sees a skill's name and description, opens SKILL.md only if relevant, then references and scripts only when needed. That is *select* + *isolate*.

## Thesis candidates
- "The model is not the bottleneck. What it sees is."
- "Prompt engineering asks what to say. Context engineering asks what to show."

## Not available (so not used)
- No metrics, benchmarks or results. This is a concept piece.
