# Bookend pages — the cover and the THANK YOU page

Every deck opens and closes the same way. It's the owner's signature: readers should recognise the format the moment they see it, whatever the design. Only the *style* changes with each deck's direction or reference. The *structure* doesn't.

Read the owner's details from `state/profile.json → brand_block`.

## The brand block (both pages, identical)
- **Position:** top-right, right-aligned, about 72px from the right edge and 90px from the top.
- **Line 1–2:** the eyebrow in caps, in the deck's **display font**, bold, about 26–30px, tight leading (0.95). For Karan that's `AUTOMATED` / `INFRASTRUCTURE`.
- **Line 3–4:** the credit and the name, in the deck's **text font**, regular, about 16–18px. For Karan that's `Designed & Architected by` / `Karan Paliwal`.
- Same colour as the giant title.
- It never appears on inner pages, and inner pages carry no owner name at all.

## Cover (page 1)
- **The giant title fills the page.** Set the project name in the display font, as big as it can go: usually 2–3 lines, with cap height filling about 55–70% of the page height. It may bleed off the top or left edge (mark it `data-bleed`) the way the owner's original decks do. One huge typographic statement, nothing competing with it.
- **Brand block:** top-right, as above. The title must not touch it. If they would collide, the title goes below the block's bottom edge or stays left of its left edge.
- **Subtitle:** one sentence, ≤ 22 words, in the text font at 17–20px, bottom-left, about 72px from the left and 120–150px from the bottom.
- **Optional:** one quiet signature mark (a scribble, a ghost repeat of the title, a small label like "explainer"). No infographic, no screenshot, no body copy.
- **Case 2:** a small honest marker ("explainer", "field notes") may sit near the subtitle.

## Closing page (last page)
- **"THANK YOU."** in the display font, giant, two lines (`THANK` / `YOU.`), filling the page and bleeding off the top/left edge like the cover. If the direction sets type lowercase, `thank` / `you.` is fine. The word stays the same.
- **Brand block:** top-right, identical to the cover.
- **Ending line:** one concise sentence, bottom-left in the text font at 17–20px. It's the deck's thesis or a closing truth ("Most manual work isn't necessary. It just hasn't been systemized yet."). Not a question, not a CTA, not a list.
- **Optional:** the contact line from the profile, small, under the brand block or bottom-right.
- Nothing else on the page.

## Following a reference or direction
The bookends take the deck's direction:
- its display font
- its palette (light, dark or colour-flood ground)
- its signature move (one scribble circle, a ghost duplicate of the word, a grain texture)

What never changes is the anatomy: giant title, brand block top-right, one line bottom-left.

## Build notes
- Giant type: put the title in a `data-slot="title"` box with `data-fit` and `data-bleed` when it bleeds. Set `line-height` 0.8–0.9 and tight tracking for condensed faces.
- Check by eye that the title really dominates. If the page shows more than about 35% empty ground, make the title bigger.
