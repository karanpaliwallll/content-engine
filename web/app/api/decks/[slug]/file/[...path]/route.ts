import { promises as fs } from "node:fs";
import path from "node:path";
import { deckFilePath } from "@/lib/decks";
import { refuseUnlessLocal } from "@/lib/guard";

const TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string; path: string[] }> },
) {
  const refused = refuseUnlessLocal(request, { write: false });
  if (refused) return refused;
  const { slug, path: parts } = await params;
  const file = deckFilePath(slug, parts);
  if (!file) return new Response("Not found", { status: 404 });

  try {
    const body = await fs.readFile(file);
    const ext = path.extname(file).toLowerCase();
    const headers: Record<string, string> = {
      "Content-Type": TYPES[ext] ?? "application/octet-stream",
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff",
    };
    if (ext === ".svg") headers["Content-Security-Policy"] = "default-src 'none'; style-src 'unsafe-inline'";
    if (new URL(request.url).searchParams.has("download")) {
      headers["Content-Disposition"] = `attachment; filename="${slug}${ext === ".pdf" ? "" : "-" + path.basename(file, ext)}${ext}"`;
    }
    return new Response(new Uint8Array(body), { headers });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
