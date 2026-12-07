# Copy: Loop Engineering (6-page cut; dropped sections kept below for reference)

> Live pages: Cover, 01 Still typing, 02 The definition, 03 Anatomy, 04 What it won't do, Closing.
> Definition body is now: "Prompt engineering asked what to say. Context engineering asked what the model sees. Loop engineering asks who does the prompting. You set the purpose once, and the agent acts, gets checked and adjusts until a condition you can verify is true."

## Cover
- title: LOOP / ENGINEERING
- marker: explainer
- subtitle: How builders stopped typing every prompt and started designing the systems that prompt their agents.

## 01 // STILL TYPING
- headline: Right now, you are the loop.
- body: You open the agent. You type the task. You wait. You read the diff, paste the error back and type again. The agent is fast, but it only works while you sit there. Close the laptop and the work stops. You're its scheduler, its reviewer and its memory.
- visual: an illustrative chat session; every turn starts with "you".
- kicker: The agent is fast. You are the bottleneck.

## 02 // THE THIRD SHIFT
- headline rows: Prompt. → "What should I say?" / you polish the ask · Context. → "What should it see?" / you curate the window · Loop. → "Who does the prompting?" / a system you design
- body: Each shift moved the question up a level. Peter Steinberger, Boris Cherny and Addy Osmani put words to the third one in June 2026. It doesn't replace the first two. A loop still runs on good prompts and clean context.
- kicker: Each layer still sits on the one below.

## 03 // THE DEFINITION
- headline: A loop is a goal with a stop rule.
- body: You set the purpose once. The agent acts, something checks the result, the plan adjusts, and it goes again. It stops only when a condition you can verify is true.
- pair: never ends "make the site faster" · ends "home page loads under 2s in the perf test"
- cycle: Goal (say what "done" looks like) → Action (agent edits, runs, calls tools) → Observation (tests and a checker read it) → Adjustment (fix the plan, go again); centre: Stop when all auth tests pass and lint is clean
- kicker: No stop rule, no loop. Just a costly while(true).

## 04 // ANATOMY
- headline: Five parts and a memory.
- body: Take any working loop apart and the same pieces show up. Something starts it. Something keeps agents apart. Something tells them how this project works. Something connects them to real tools. One agent writes while another checks. And a file outside the chat remembers, because, as Osmani puts it, the agent forgets but the repo doesn't.
- map: Automation → [worktree: Maker ⇄ Checker] → State → (next run reads it) → Automation; Skills feed the worktree; Connectors take the result out.
- kicker: Skip the state file and every run starts from zero.

## 05 // ONE MORNING
- headline: A morning loop, step by step.
- body: This is the shape Addy Osmani says he keeps coming back to. Nobody types a prompt. A schedule starts it, a state file carries it, and a person only sees what the loop couldn't finish.
- rail: Schedule (fires every morning) → Triage skill (reads CI failures, issues, commits) → State file (findings written down) → Worktree (one per finding) → Maker (drafts the fix) → Checker (reviews against skills and tests) → Connector (opens the PR, updates the ticket) → Triage inbox (whatever's left, for you)
- kicker: Nobody typed a prompt. Somebody designed the loop.

## 06 // WHAT IT WON'T DO
- headline: "Done" is a claim, not a proof.
- body: The loop moves the work. It doesn't move the responsibility.
- table (what slips → what you keep doing):
  - Verification: a checker agent is still just an agent → read the evidence, not the summary
  - Comprehension debt: code ships faster than anyone understands it → review what you'd have to debug
  - Intent debt: the reasons behind the system get lost → write decisions into skills and agent docs
  - Cognitive surrender: you stop judging and start accepting → keep the ship-or-block call yourself
  - Token cost: failed attempts repeat on your bill → cap iterations, stop when progress stalls
- kicker: Automate the work. Keep the judgment.

## 07 // WHERE TO START
- headline: Build it in this order.
- body: Don't start with the schedule. A loop that runs on its own but forgets, guesses and grades its own homework just makes mistakes faster, overnight.
- list: A state file the agent reads first · One skill for how this project works · A separate checker with a stop rule · Then, and only then, a schedule
- kicker: Memory first. Schedule last.

## Closing
- THANK YOU.
- ending: Stop prompting the agent. Design the loop that does.
