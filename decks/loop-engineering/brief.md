# Brief: Loop Engineering

- **Case:** 2. A concept explainer, not a product. The cover carries an honest marker ("Explainer" / "Field notes").
- **Byline:** profile brand block (Karan Paliwal), cover + THANK YOU only.
- **Voice:** default voice guide.
- **Audience:** _to confirm_. Probably builders who use coding agents (Claude Code, Codex) and still drive them by typing every prompt.

## Core idea
Prompt engineering asked *what to say*. Context engineering asked *what the model should see*. Loop engineering asks *who does the prompting*. You stop being the person who prompts the agent and design the system that does it: it finds the work, hands it out, checks it, writes down what's done and picks the next thing.

## Facts to use (checked against sources)
- **Origin (June 2026):** Peter Steinberger posted "you should be designing loops that prompt your agents". Boris Cherny (Claude Code, Anthropic) said "my job is to write loops". Addy Osmani's essay *Loop Engineering* (7 June 2026) turned those lines into a practice. Credit the framing to them; don't claim anyone "coined" it.
- **A loop is a recursive goal:** you define the purpose, the agent iterates until a verifiable condition holds. Cycle (IBM): **Goal → Action → Observation → Adjustment**.
- **Osmani's building blocks** (five, plus one place to remember):
  - **Automations:** a schedule or trigger that finds and triages work. This is what makes a loop a loop.
  - **Worktrees:** isolated parallel workspaces, so agents don't collide.
  - **Skills:** SKILL.md files holding project knowledge the agent would otherwise guess.
  - **Plugins / connectors:** MCP links to real tools (issue tracker, DB, Slack).
  - **Sub-agents:** split the one who writes from the one who checks (maker/checker).
  - **State:** a markdown file or board outside the conversation. "The agent forgets, the repo doesn't."
- **IBM adds:** **hooks** (event-triggered policy checks, e.g. pre-commit) and **context engineering** (summarising earlier iterations) as parts of the loop.
- **Stop rules:** vague goals ("make the site faster") never end. Good ones are checkable ("all tests in test/auth pass and lint is clean"). /goal-style runs have a separate small model judge "are we done?" after each turn.
- **Example loop (Osmani's own):** each morning an automation runs a triage skill over yesterday's CI failures, issues and commits → writes findings to state → each finding gets a worktree → sub-agent A drafts the fix, sub-agent B reviews it against skills and tests → connector opens the PR and updates the ticket → leftovers go to a triage inbox.
- **What the loop still doesn't do for you:**
  - **Verification:** "done" is a claim, not proof. A checker agent is still just an agent.
  - **Comprehension debt:** code shipped faster than it is understood.
  - **Intent debt:** the *why* behind the system is lost (IBM; Osmani in a linked post).
  - **Cognitive surrender:** accepting whatever the loop returns.
  - **Token cost:** badly built loops burn budget on repeated failed attempts. Unattended loops make unattended mistakes.
- **Layers stack, they don't replace each other:** a loop still needs good prompts and good context inside it.

## Karan's own grounding
_To confirm with Karan._ Candidates from his existing work:
- **Content Engine** (this tool): render → QA report → fix → re-render until clean. The renderer is the checker, and qa.json is the stop rule.
- **Model Agnostic AI-OS v1:** a project status file and handoff notes = the loop's *state*.
- **The Art of Building Skills:** skills = the loop's project knowledge.

## Thesis candidates
- "Stop prompting the agent. Design the loop that does."
- "The prompt was the unit of work. Now the loop is."
- "Agents run the inner loop. You own the outer one." (secondhand, from Osmani's July follow-up; verify before using)

## Sources
- Addy Osmani, *Loop Engineering*, addyosmani.com/blog/loop-engineering (7 Jun 2026)
- IBM Think, *What is loop engineering?*, ibm.com/think/topics/loop-engineering (17 Jul 2026)
- AI Builder Club summary, aibuilderclub.com/blog/loop-engineering-addy-osmani (Jul 2026), secondary only
