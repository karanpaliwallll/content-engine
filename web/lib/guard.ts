import "server-only";

const LOCAL_HOSTS = new Set(["127.0.0.1", "localhost", "[::1]"]);

function hostname(hostHeader: string | null) {
  if (!hostHeader) return null;
  try {
    return new URL(`http://${hostHeader}`).hostname;
  } catch {
    return null;
  }
}

/**
 * Runs start an agent that can write files and run scripts on this machine, so only
 * this app's own pages may call the run API:
 * - the Host must be a loopback name (blocks DNS-rebinding),
 * - the Origin must be the same host (blocks other websites posting to localhost).
 * Returns a Response to send back when the request is refused, otherwise null.
 */
export function refuseUnlessLocal(request: Request, { write }: { write: boolean }) {
  const host = request.headers.get("host");
  const name = hostname(host);
  if (!name || !LOCAL_HOSTS.has(name)) {
    return Response.json({ error: "This app only answers on localhost." }, { status: 403 });
  }
  if (write) {
    const origin = request.headers.get("origin");
    let ok = false;
    try {
      ok = !!origin && new URL(origin).host === host;
    } catch {
      ok = false;
    }
    if (!ok) return Response.json({ error: "Requests must come from the app itself." }, { status: 403 });
  }
  return null;
}
