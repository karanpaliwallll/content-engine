import { promises as fs } from "node:fs";
import path from "node:path";
import { DECKS_DIR, SKILL_DIR } from "@/lib/decks";
import { engineStatus } from "@/lib/engine";
import Topbar from "../topbar";

export const dynamic = "force-dynamic";

async function profile(): Promise<Record<string, unknown>> {
  try {
    return JSON.parse(await fs.readFile(path.join(SKILL_DIR, "state", "profile.json"), "utf8"));
  } catch {
    return {};
  }
}

function show(v: unknown) {
  if (v == null || v === "") return "—";
  if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") return String(v);
  return JSON.stringify(v);
}

export default async function Settings() {
  const [engine, prof] = await Promise.all([engineStatus(), profile()]);
  const brand = (prof.brand_block ?? {}) as Record<string, unknown>;
  const profEntries = (
    [
      ["Owner", prof.owner ?? prof.name],
      ["Brand eyebrow", brand.eyebrow],
      ["Credit line", brand.credit && brand.name ? `${brand.credit} ${brand.name}` : undefined],
      ["Brand placement", brand.placement],
      ["Contact", prof.contact],
      ["Voice", prof.voice],
    ] as [string, unknown][]
  ).filter(([, v]) => v != null && v !== "");

  return (
    <>
      <Topbar trail={[{ label: "settings" }]} />
      <div className="page" style={{ maxWidth: 880 }}>
        <div className="page-head">
          <div>
            <p className="label">
              <b>■</b> settings
            </p>
            <h1>Settings</h1>
            <p>Everything runs on this machine. Nothing here is sent anywhere.</p>
          </div>
        </div>

        <section className="panel">
          <div className="panel-head">
            <span className="label">Engine</span>
            <span className={engine.ready ? "tag tag--acid" : "tag"}>{engine.ready ? "ready" : "not found"}</span>
          </div>
          <div className="panel-body">
            <dl className="meta" style={{ gridTemplateColumns: "140px 1fr" }}>
              <dt>Agent</dt>
              <dd>
                {engine.agent}
                {engine.version ? ` ${engine.version}` : ""}
              </dd>
              <dt>Billing</dt>
              <dd>Your own subscription. No API key.</dd>
              <dt>Status</dt>
              <dd style={{ color: "var(--muted)" }}>{engine.note}</dd>
            </dl>
          </div>
        </section>

        <section className="panel">
          <div className="panel-head">
            <span className="label">Folders</span>
          </div>
          <div className="panel-body">
            <dl className="meta" style={{ gridTemplateColumns: "140px 1fr" }}>
              <dt>Decks</dt>
              <dd>{DECKS_DIR}</dd>
              <dt>Skill</dt>
              <dd>{SKILL_DIR}</dd>
            </dl>
          </div>
        </section>

        <section className="panel">
          <div className="panel-head">
            <span className="label">Profile</span>
            <span className="label">skill/state/profile.json</span>
          </div>
          <div className="panel-body">
            {profEntries.length ? (
              <dl className="meta" style={{ gridTemplateColumns: "140px 1fr" }}>
                {profEntries.map(([k, v]) => (
                  <div key={k} style={{ display: "contents" }}>
                    <dt>{k}</dt>
                    <dd>{show(v)}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p style={{ color: "var(--muted)" }}>No profile yet. The engine asks for it on your first deck.</p>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
