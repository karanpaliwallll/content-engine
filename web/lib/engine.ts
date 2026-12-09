import "server-only";
import { execFile } from "node:child_process";

export type EngineStatus = {
  ready: boolean;
  installed: boolean;
  signedIn: boolean;
  agent: string;
  version?: string;
  note: string;
};

let cached: { at: number; status: EngineStatus } | null = null;

function run(cmd: string, args: string[]) {
  return new Promise<string>((resolve, reject) => {
    execFile(cmd, args, { timeout: 15000, windowsHide: true }, (err, stdout) =>
      err ? reject(err) : resolve(String(stdout).trim()),
    );
  });
}

/**
 * Checks for a signed-in agent CLI on this machine. Generation runs through it,
 * on the user's own subscription, so no API key is needed.
 * Claude Code is the first agent checked; others can be added the same way.
 */
export async function engineStatus(fresh = false): Promise<EngineStatus> {
  if (!fresh && cached && Date.now() - cached.at < 30_000) return cached.status;
  const base = { agent: "Claude Code" };
  let status: EngineStatus;

  let version: string | undefined;
  try {
    version = (await run("claude", ["--version"])).split(/\s/)[0];
  } catch {
    status = {
      ...base,
      ready: false,
      installed: false,
      signedIn: false,
      note: "Not found. Install Claude Code and sign in to generate decks.",
    };
    cached = { at: Date.now(), status };
    return status;
  }

  let signedIn = false;
  try {
    const auth = JSON.parse(await run("claude", ["auth", "status"]));
    signedIn = auth?.loggedIn === true;
  } catch {
    signedIn = false;
  }

  status = {
    ...base,
    version,
    installed: true,
    signedIn,
    ready: signedIn,
    note: signedIn
      ? "Signed in. Decks run on your own subscription."
      : "Installed but not signed in. Run `claude auth login` in a terminal, then refresh.",
  };
  cached = { at: Date.now(), status };
  return status;
}
