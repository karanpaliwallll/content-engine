# Layout primitives and slots

Pages are hand-composed HTML. Freedom comes from the composition; editability comes from **slots**. Every piece of content sits in an element with `data-slot`, so a later editor (or you, on a revision) can find it and replace it without breaking the design.

## Page skeleton
```html
<!doctype html>
<html><head>
<meta charset="utf-8">
<link rel="stylesheet" href="<display font css url>">
<link rel="stylesheet" href="<text font css url>">
<link rel="stylesheet" href="file:///<skill>/assets/base.css">
<link rel="stylesheet" href="design.css">
<script src="file:///<skill>/assets/fit.js"></script>
</head><body>
  <section class="page p-cover" data-section="cover"> ... </section>
  <section class="page p-problem" data-section="problem"> ... </section>
</body></html>
```
- Canvas: 1456×816. Safe area: 72px sides, 56px top/bottom (`.safe`). Bleeding past it is a design choice; mark the element `data-bleed` so QA allows it.
- Fonts are loaded via `<link>` to the CSS URL in `fonts/registry.json`. Prefer absolute `file:///` paths for local assets so the file renders from anywhere.

## Slot names
| slot | content |
|---|---|
| `tag` | section label, e.g. `02 // HOW IT THINKS` |
| `headline` | the page's big line |
| `body` | paragraph(s) |
| `list` | bullets or a flow (`<ol>`/`<ul>`) |
| `kicker` | closing one-liner |
| `visual-1`, `visual-2`, `visual-3` | structured diagrams, illustrated infographics or real screenshots (see `infographics.md` for the page mix) |
| `title`, `subtitle`, `brand`, `ending` | bookend parts (cover and THANK YOU page) |
| `stat-1..n`, `label-1..n` | numbers and callout labels |

Inner pages carry no owner name: just the tag (top-right), the folio (bottom-left) and the kicker (bottom-right). See `bookends.md` for pages 1 and last.

Add `data-solid` to every infographic shape that must keep clear of its neighbours: nodes, markers, cards, bars. QA reports any text or solid shape that overlaps another (`collision`), and any visual or card slot whose content leaves more than about a third of it empty (`sparse`).

Text slots get a fixed width. Slots that must not grow (headlines especially) also get a fixed height and `data-fit` plus `data-fit-min="<px>"`, so `fit.js` shrinks them to fit. When QA reports `fit-min`, shorten the copy rather than shrinking further.

## Primitives
Mix them; one hero per page.
- **Giant headline.** Display type at 100–260px with tight leading (0.82–0.95) and negative tracking for condensed faces. It may bleed off one edge (`data-bleed`).
- **Ghost type.** The headline (or a section word) repeated huge behind the content at 4–10% contrast. It's decoration only, so give it no slot.
- **Overlapping windows.** 2–3 screenshots in frames, offset 24–60px, with depth (a shadow or a hard offset shadow) and one on top showing the key detail.
- **Split column.** Text on one side and a visual on the other, at a 5/7 or 4/8 split rather than 6/6.
- **Full-bleed visual.** The screenshot or mock fills the page, with text in a solid panel over it.
- **Stat block.** 2–4 huge numbers with small labels, for real numbers only.
- **Flow rail.** Numbered steps joined by arrows or lines, horizontal or snaking.
- **Comparison grid.** Rows are alternatives and columns are capabilities, with check/cross glyphs drawn in CSS.
- **Callout.** A zoomed crop of part of a screenshot with a leader line to a label.
- **Marquee band.** One strip of repeating text across the page.

## Mock UIs (rarely; infographics come first)
Read `infographics.md` first: the owner prefers infographics to screenshot-like windows. Use a mock UI only when the point is literally "this is what the screen looks like", and keep it small, with no more than one per deck unless asked. Build them in HTML inside the page, in the deck's palette, so the text stays crisp vector in the PDF. Recipes:
- **Terminal:** a window bar with three dots (or a style-appropriate title bar), mono text, prompt glyphs, an accent colour for commands, a blinking-cursor block.
- **File tree:** mono, indented with `├──` / `└──`, folder and file glyphs drawn with CSS or Unicode, a size/date column.
- **Data table:** header row, 3–5 rows of plausible *illustrative* data, one highlighted row.
- **Flow diagram:** boxes plus SVG arrows; label every edge if it carries meaning.
- **Dashboard card:** a title, one metric, a sparkline drawn as an SVG path.
- **Chat:** 3–4 alternating bubbles showing the before/after of a conversation.
- **Code card:** 6–12 lines of real-looking code with simple manual highlighting via spans.

The text inside a mock must be specific to the project (real file names, step names, field names from the intake), never lorem ipsum. In Case 2 these are illustrations; don't caption them as live product screenshots.

## Real screenshots (Case 1)
- Look at every screenshot before placing it (open the image). Decide which region holds the story, and crop to it with a wrapper `overflow:hidden` plus `object-fit: cover; object-position: X% Y%`, or scale it up and position it.
- Wide workflow canvases: crop to the most readable cluster of nodes, and optionally show the full canvas small and the crop big.
- Tables: crop to 3–6 columns that matter. Highlight the key column with an overlay band.
- Never stretch or squash: keep the aspect ratio and crop instead.
