Shipping is not the test. Shipping is the thing you do after the test.

You change a prompt. You swap a model. You try two examples, they look fine, you ship.
The agent now meets thousands of real inputs you never checked.
Most are fine. Some aren't — and nothing tells you which, until a user does.

The problem isn't judgment. It's that nobody measured it.

So here's how I think about evals: the tests you write for an agent so you know it works before you trust it with real work.

→ Collect real tasks, not toy ones
→ Decide what a good answer looks like
→ Grade — code where you can, a judge model where you need real judgment
→ Run the set on every change, prompt or model
→ Watch the score move, and ship only when it doesn't drop

It isn't a unit test (checks code, not judgment). It isn't a vibe check (doesn't scale, isn't repeatable). It isn't user complaints (that's the eval you ran in production, after shipping broken).

If you can't measure it, you're just hoping.

Full breakdown in the slides below.
