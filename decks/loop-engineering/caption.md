First the skill was writing a better prompt.
Then it was giving the model better context.
Now it's not typing the prompt at all.

You open the agent.
You type the task. You wait.
You paste the error back. You type again.
Close the laptop and the work stops.

The agent was never the bottleneck. You were the loop.

That's the idea behind loop engineering. Addy Osmani wrote it up in June, building on what Peter Steinberger and Boris Cherny had been saying: stop prompting your agents, and design the loops that prompt them.

Take a working loop apart and the same parts show up:
→ an automation that starts it
→ worktrees so agents don't collide
→ skills so they don't guess
→ connectors to the real tools
→ one agent that writes, another that checks
→ a state file, because the agent forgets and the repo doesn't

Plus a stop rule you can verify. "Make it faster" never ends. "All auth tests pass" does.

The loop moves the work. It doesn't move the responsibility. Checking the evidence, understanding the code and making the ship call are still yours.

Stop prompting the agent. Design the loop that does.

What's the first loop you'd hand off?

Slides below.
