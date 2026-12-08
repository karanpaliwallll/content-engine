# Saved themes

Designs the owner liked and wants to reuse. A saved theme is a finished deck's look, kept so the next deck can start from it without redoing the specimen round.

```
themes/
  components.css        shared component kit: bookend + inner-page layout, boxes, connectors,
                        chat mock, ladder, table, step list (look comes from theme tokens)
  example-deck.html     a full deck built with the kit (Loop Engineering), to copy page patterns from.
                        It also holds the <svg><defs> block with arrow markers and the #wobble filter.
  <theme-slug>/
    theme.json          name, mood, what it suits, fonts (with CSS URLs), palette, signature, notes
    theme.css           the theme's tokens and treatments (becomes the deck's design.css)
    preview/*.png       cover, two inner pages, closing: what the user is shown when choosing
```

## Current themes
| theme | look | fonts |
|---|---|---|
| **Pixel Desk** (`pixel-desk`) | graph paper, black + mustard, diagrams as little OS windows with hard shadows, dashed right-angle arrows | Pixelify Sans / Hanken Grotesk / Patrick Hand |
| **Marker Board** (`marker-board`) | cobalt blue, cream cards with tape, yellow hand-drawn marker arrows and loop circles | Big Shoulders Display / Familjen Grotesk / Caveat |

## When the skill offers them
At the start of the design step (SKILL.md step 3), the template question lists the saved themes first, with their preview PNGs. The user can also name one upfront ("make a deck on X in Marker Board"), which skips the question.

## Using a theme
1. `node scripts/theme.mjs use <theme-slug> decks/<slug>` copies `design.css` and `components.css` into the deck and prints the `<head>` lines.
2. Copy the `<svg><defs>` block from `example-deck.html` into the deck body.
3. Compose the pages with the kit's classes (`.box`, `.box.hot`, `.arrows`, `.lbl`, `.chat`, `.rows`, `.tbl`, `.steps`, `.frame`). Copy patterns from `example-deck.html`, but write the new deck's own pages and diagrams: the theme is reused, the layouts are not.
4. Small tweaks ("Marker Board but green") go in the deck's `design.css` only. If the user wants to keep the tweak, save it as a new theme.

## Saving a theme
When the user says "save this design" (or "store this theme"):
1. `node scripts/theme.mjs save <new-slug> decks/<slug> --name "Display Name"`.
2. Fill in `theme.json` from the deck's `design.css`: fonts with registry CSS URLs, palette, signature, mood, best_for.
3. If the deck used its own layout CSS rather than `components.css`, merge its reusable parts into `components.css` (theme-only decorations get `class="only-<slug>"`).
4. Add the theme to the table above.

Saved themes are exempt from the "avoid recent designs" rule in `suggest.mjs`. Reusing them is the point. Bookend anatomy, the 7-page format and the banned patterns still apply.
