import { refuseUnlessLocal } from "@/lib/guard";
import { loadRun, viewRun } from "@/lib/runs";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const refused = refuseUnlessLocal(request, { write: false });
  if (refused) return refused;
  const { slug } = await params;
  const run = await loadRun(slug);
  if (!run) return Response.json({ error: "No run with that name." }, { status: 404 });
  return Response.json(await viewRun(run), { headers: { "Cache-Control": "no-store" } });
}
