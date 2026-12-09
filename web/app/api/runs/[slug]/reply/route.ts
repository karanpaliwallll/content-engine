import { refuseUnlessLocal } from "@/lib/guard";
import { replyToRun, RunError } from "@/lib/runs";
import { engineStatus } from "@/lib/engine";

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const refused = refuseUnlessLocal(request, { write: true });
  if (refused) return refused;
  const { slug } = await params;

  let message = "";
  try {
    message = String((await request.json())?.message ?? "").trim();
  } catch {
    return Response.json({ error: "Send JSON with a message." }, { status: 400 });
  }
  if (!message) return Response.json({ error: "Write a reply first." }, { status: 400 });
  if (message.length > 20_000) return Response.json({ error: "That reply is too long." }, { status: 400 });

  const engine = await engineStatus(true);
  if (!engine.ready) return Response.json({ error: engine.note }, { status: 503 });

  try {
    await replyToRun(slug, message);
    return Response.json({ ok: true });
  } catch (err) {
    if (err instanceof RunError) return Response.json({ error: err.message }, { status: err.status });
    throw err;
  }
}
