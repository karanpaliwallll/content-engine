# Brief: Evals for AI Agents

- **Case:** 2 (idea / explainer)
- **Owner:** Karan Paliwal (profile defaults apply — no byline question needed)
- **Voice:** default (`references/voice-guide.md`)
- **Screenshots:** none supplied

## What it is
Evals: the tests you write for an AI agent so you know it works before you trust it with real work. A set of real tasks, a way to grade the answers, and a score you track on every change.

## Who it's for
Builders shipping agents and automations.

## The problem it answers
People change a prompt or a model, try two examples by hand, and ship. Things break quietly — there's no signal that a change helped or hurt until it's already in production.

## How it works
1. Collect real tasks (not toy examples).
2. Decide what a good answer looks like.
3. Grade the answers — with code where possible, with a judge model where judgment is needed.
4. Run the set on every change.
5. Watch the score over time, not just once.

## What it's confused with (alternatives / where others stop)
- **Unit tests** — check code paths, not whether the agent's judgment or output quality holds up.
- **Vibe checks** — a person trying a couple of examples by hand; doesn't scale, isn't repeatable, isn't comparable across changes.
- **User complaints** — a lagging signal; by the time someone complains, it already shipped broken.

## Principles (honest, derived from the above — no invented claims)
- Grade real tasks, not toy ones.
- Let code grade what it can; save the judge model for actual judgment calls.
- Score every change, not just the big ones.
- One passing run means nothing — track the trend.

## What broke / real anecdote
None supplied — this page is skipped.

## Interface
None — kept tool-agnostic and conceptual, no specific CLI/dashboard/framework referenced.

## Real results
None — Case 2 explainer; no metrics invented.

## What's next
Not supplied; not needed as a standalone page — the thesis closes the deck.

## One-line thesis
If you can't measure it, you're just hoping.
