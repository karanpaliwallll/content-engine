# Visuals: the page mix, illustrated infographics and structured diagrams

## Not every page gets a visual
A deck where every page carries a diagram feels mechanical. Mix three kinds of inner page, and decide the kind per page from what that page has to say:

| kind | what it is | use it when | owner's example |
|---|---|---|---|
| **text-led** | headline + body (+ a short list), no visual, or one small structured element | the idea is already concise and compact; a picture would only decorate | the definition page ("context engineering is not prompt engineering.") |
| **structured** | a table, stack, ladder, card set, comparison grid or flow rail drawn in HTML | the content *is* a structure: layers, order, options, steps | the context-window stack, the load-order ladders |
| **illustrated infographic** | an image-like graphic with icons or illustration plus labels | the page must make a reader *feel* the problem or *see* how the system works | the funnel graphic in his Lead Gen deck |

Rules of thumb for the 4 inner pages: 1 illustrated infographic (2 at most), 1–2 structured, 1 text-led. Never two illustrated pages in a row. The problem page and the how-it-works/architecture page are the usual homes for the illustrated ones. Principles, definitions and the closing almost never need one.

Mark each page's kind in the outline (`visual: text-led | structured: stack | illustrated: …`) so the user approves the mix along with the sections.

## Where the visuals come from
**Case 1 (real project).** Start from the user's screenshots.
- Map each screenshot to the section it proves: workflow canvas → architecture, database → memory, UI → interface.
- Show it cropped and framed when seeing the real thing matters.
- Otherwise redraw it as a structured diagram: an n8n canvas becomes a flow rail with the real node names, and an Airtable base becomes a schema with the real fields.

**Case 2 (idea only).** Work out what the topic is about and which 1–2 pages need an illustrated infographic. Then make it, in this order of preference:
1. **Draw it.** Build an inline SVG illustration in the deck's palette and line style, with simple icons (documents, chat bubbles, a model head, a database, a gauge) and real labels. Keep it clean: one idea, 3–6 labelled parts, plenty of air.
2. **Use an openly licensed image from the web.** Only use sources whose licence allows reuse in a public post: Wikimedia Commons (CC0 / CC-BY), Openverse, unDraw, Open Peeps. Recolour it to the palette when possible. Record the source URL and licence in `spec.json`, and credit CC-BY in the figure caption. Never use watermarked stock, Google Images results, or anything without a clear licence.
3. **Use an image model**, only if the user has one configured (e.g. a Gemini API key). Ask for no text inside the image, and add the labels in HTML on top.

## Banned patterns, whatever the reference or theme
These read as AI slop. Never draw them:
- sunbursts, rays, sparkles or starbursts around a word or number
- a lone word centred in a decorative badge, seal or burst
- big thin numerals (01–05) beside a ruled-line list, used as the whole page design
- emoji used as icons
- gradient blobs, glows and floating 3-D shapes as decoration
- icons sprinkled with no label or meaning

When a page holds a list of rules or principles, make it compact and structured instead: a two-column "instead of → do this" table, or a tight list under a strong headline.

## Structured diagrams: pick the form
| the page says… | draw… |
|---|---|
| steps happen in order | **flow rail**: numbered nodes left→right or snaking, labelled connectors |
| something repeats / loops | **cycle**: 4–6 nodes on a ring, arrow direction clear, label in the centre |
| a thing has layers / parts | **stack**: equal-height bands, each labelled, one highlighted |
| what gets loaded/used first | **ladder**: vertical numbered steps with connectors and short notes |
| options compared / old vs new | **comparison table**: rows × columns, drawn ticks/crosses or "instead of → do this" |
| several kinds of something | **card set**: 3–4 equal cards, each title + one line + one example |
| a system with parts that talk | **system map**: boxes for components, arrows for data, a label on every arrow |
| data the project stores | **schema**: tables as boxes with 3–6 real field names, relation lines |
| real numbers | **stat block** or a small honest bar chart (real data only) |

## Spacing rules (QA checks these, so do them on purpose)
1. **Nothing touches.** Text, numbers, circles, icons, arrows and box edges keep at least **10px** apart, and 16px between separate groups.
2. **Markers are real elements.** Draw a numbered circle as the element itself (fixed `width`/`height`, `border`, `border-radius:50%`, flex-centred number). Never use a `::after` that spills outside its box. Mark shapes `data-solid`.
3. **Boxes fit their content.** A box should be 60–90% filled. QA reports `sparse` when a box is more than about a third empty.
4. **Siblings are consistent.** Cards, layers, rows and nodes in one diagram share the same size and padding, unless the size encodes data (then label the data).
5. **One grid.** Align edges with the page grid and with each other. Connectors start and end exactly on box edges.
6. **Labels sit beside or inside their shape, never on a stroke.**
7. **Hand-drawn decoration** may cross a headline on purpose, but never a label.

## Style
- The theme's palette, line weight and signature move: the same stroke width everywhere (2–3px is typical), one fill colour for emphasis, one highlight per graphic.
- Labels in the mono or text font at 13–16px. The display font only for big numbers.
- Real names from the brief (fields, steps, files, tools), never placeholders.
- A small figure caption (`fig. 03 — …`) when it helps, without crowding the graphic.
