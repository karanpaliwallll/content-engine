# Generated infographics

An infographic page can be **illustrated** (drawn in code as inline SVG, see `infographics.md`) or **generated** (made by an image model). The user chooses per page in step 2, and can ask for both to compare. This file covers the generated mode.

## When generated is the better pick
| pick **generated** when… | pick **illustrated** when… |
|---|---|
| the page has to make the reader *feel* something: a pile-up, a mess, a scene, a metaphor | the page is a precise mechanism: exact steps, exact fields, exact numbers |
| a pictorial scene, texture or depth would carry the idea | every label must be exact and there are many of them |
| the direction is rich or painterly (risograph, isometric, editorial illustration) | the direction is strict line work (blueprint, swiss grid, terminal) |

Say which you'd recommend when you ask, and why, in one line.

## Getting an image model
Any of these works; use the first one available:
1. **`scripts/imagegen.mjs`** with an API key in `<skill>/.env` or the deck folder's `.env` (both git-ignored):
   ```
   GEMINI_API_KEY=...      # Google AI Studio key → Gemini image models
   OPENAI_API_KEY=...      # OpenAI key → GPT Image models
   ```
   Optional overrides: `CE_IMAGE_PROVIDER=gemini|openai`, `CE_IMAGE_MODEL=<model id>`.
2. **Your environment's own image tool**, if the agent you run in has one. Give it the same prompt file and save the result to the same path.
3. **By hand:** give the user the prompt file and the target path. They run it in any image generator they like and drop the file in. Then continue.

If none is available, tell the user, offer option 3, and offer illustrated as the fallback. Never fake a "generated" image by drawing one.

## Writing the prompt
Write one prompt per image to `assets/gen/<name>.prompt.md`. It is plain text sent to the model, so keep it concrete. Cover these parts, in this order:

1. **Subject.** The one idea of the page as a scene or object, e.g. "a desk inbox tray overflowing with paper invoices; three are pulled out by a mechanical arm into three labelled chutes".
2. **Composition.** The slot's aspect and where things sit, e.g. "wide 16:9, main object left of centre, empty calm space on the right third for labels". Leave room for the HTML labels.
3. **Style lock.** Translate the chosen direction:
   - archetype words ("flat risograph print", "isometric line illustration", "neo-brutal sticker art")
   - the palette as hex codes with roles, and "use only these colours"
   - line weight and edge treatment ("2px black outlines, hard offset shadows, no gradients")
   - the background: the deck's ground hex, or "transparent background" when the model supports it
4. **No text.** "No text, letters, numbers, logos or watermarks anywhere in the image." Labels are added in HTML: they stay accurate, editable and on-font, and QA can check them. Only bake text in if the user asks; then keep it to 6 short words or fewer and check every letter.
5. **Avoid list.** "No sunbursts or rays, no badges or seals, no emoji, no glossy 3D blobs, no glowing gradients, no stock-photo people, no fake app screens."

Keep a small `assets/gen/<name>.png.json` record (the script writes it): provider, model, prompt file, date.

**Privacy.** The prompt goes to a third-party API. Describe the *shape* of the work ("a supplier", "an accounting team"), never client names, private data, IDs or secrets.

**Case 1 honesty.** A generated image illustrates the idea. It must not pass as a screenshot of the user's real product or as real data. Real UI comes from real screenshots.

## Generating
```
node <skill>/scripts/imagegen.mjs --prompt-file decks/<slug>/assets/gen/p02-inbox.prompt.md \
  --out decks/<slug>/assets/gen/p02-inbox.png --aspect 16:9
```
- `--aspect` matches the slot: `16:9`, `3:2`, `4:3`, `1:1`, `3:4`, `2:3`, `9:16`.
- `--provider gemini|openai` and `--model <id>` override the defaults.
- `--transparent` asks for a transparent background (OpenAI GPT Image models).
- Exit code 3 means no key was found; follow "Getting an image model".

## Checking it (before it goes on a page)
Open the PNG and look. Regenerate (up to 3 tries, tightening the prompt each time) if any of these fail:
- garbled or stray text, logos or watermarks
- colours outside the palette, or a style that fights the rest of the deck
- the main idea isn't readable at a glance
- a banned pattern crept in
- no clear space where the labels need to go
After 3 failed tries, tell the user and offer the illustrated version instead.

## Placing it
- Put the image in a frame that belongs to the direction: the same border, radius, shadow or tape as the deck's other visuals. Crop with `object-fit: cover` and `object-position` rather than distorting it.
- Give the frame `data-slot="visual-1"` and the image `data-gen`.
- **Labels go on top in HTML**, in the deck's label font (13–16px): small chips, a leader line, or a dot pin on the thing it names. Give each chip a `data-slot` and each pin `data-solid`, so QA checks that nothing touches.
- One figure caption is fine (`fig. 02 · generated illustration`). Credit isn't required for your own generated images, but the spec records the source.

## Both modes ("let me compare")
1. Build the illustrated version in `deck.html`.
2. Build `alternates.html` with only the infographic pages, each using the generated version, with the same slots, copy and furniture.
3. Render it: `node <skill>/scripts/render.mjs decks/<slug>/alternates.html --png --out decks/<slug>/alternates`.
4. Show each pair side by side and ask which to keep, per page.
5. Swap the winner into `deck.html`, re-render, and record `mode` in `spec.json`. The deck stays 7 pages.
