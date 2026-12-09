import { refuseUnlessLocal } from "@/lib/guard";
import { stopRun, RunError } from "@/lib/runs";

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const refused = refuseUnlessLocal(request, { write: true });
  if (refused) return refused;
  const { slug } = await params;
  try {
    await stopRun(slug);
    return Response.json({ ok: true });
  } catch (err) {
    if (err instanceof RunError) return Response.json({ error: err.message }, { status: err.status });
    throw err;
  }
}
