import { promises as fs } from "node:fs";
import path from "node:path";
import { DECKS_DIR } from "@/lib/decks";
import { engineStatus } from "@/lib/engine";
import { refuseUnlessLocal } from "@/lib/guard";
import { createRun, listRuns, uniqueSlug } from "@/lib/runs";

const MAX_FILES = 20;
const MAX_BYTES = 15 * 1024 * 1024;
const IMAGE_EXT = /\.(png|jpe?g|webp|gif)$/i;

export async function GET(request: Request) {
  const refused = refuseUnlessLocal(request, { write: false });
  if (refused) return refused;
  const runs = await listRuns();
  return Response.json(runs.map(({ slug, title, status, updatedAt }) => ({ slug, title, status, updatedAt })));
}

export async function POST(request: Request) {
  const refused = refuseUnlessLocal(request, { write: true });
  if (refused) return refused;

  const engine = await engineStatus(true);
  if (!engine.ready) return Response.json({ error: engine.note }, { status: 503 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Send the brief as form data." }, { status: 400 });
  }

  const title = String(form.get("title") ?? "").trim().slice(0, 120);
  const brief = String(form.get("brief") ?? "").trim();
  if (!title) return Response.json({ error: "Give it a working title." }, { status: 400 });
  if (!brief) return Response.json({ error: "The brief is empty." }, { status: 400 });
  if (brief.length > 100_000) return Response.json({ error: "The brief is too long." }, { status: 400 });

  const files = form.getAll("screenshots").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_FILES) return Response.json({ error: `Up to ${MAX_FILES} screenshots.` }, { status: 400 });
  for (const f of files) {
    if (!IMAGE_EXT.test(f.name)) return Response.json({ error: `${f.name} isn't an image.` }, { status: 400 });
    if (f.size > MAX_BYTES) return Response.json({ error: `${f.name} is over 15 MB.` }, { status: 400 });
  }

  const slug = await uniqueSlug(title);
  const deckDir = path.join(DECKS_DIR, slug);
  const assets = path.join(deckDir, "assets");
  await fs.mkdir(assets, { recursive: true });

  const saved: string[] = [];
  for (const [i, f] of files.entries()) {
    const ext = path.extname(f.name).toLowerCase();
    const base = path
      .basename(f.name, path.extname(f.name))
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40);
    const name = `shot-${String(i + 1).padStart(2, "0")}${base ? `-${base}` : ""}${ext}`;
    await fs.writeFile(path.join(assets, name), new Uint8Array(await f.arrayBuffer()));
    saved.push(`assets/${name}`);
  }

  const briefFile =
    brief.replace(/\n## Screenshots\n[\s\S]*?(?=\n## |$)/, "").trimEnd() +
    (saved.length ? `\n\n## Screenshots\n${saved.map((s) => `- ${s}`).join("\n")}\n` : "\n");
  await fs.writeFile(path.join(deckDir, "brief-input.md"), briefFile);

  try {
    const run = await createRun({ slug, title, briefMarkdown: briefFile });
    return Response.json({ slug: run.slug }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err instanceof Error ? err.message : "Couldn't start the run." }, { status: 500 });
  }
}
