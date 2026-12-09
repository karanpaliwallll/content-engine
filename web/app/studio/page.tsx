import Link from "next/link";
import { listDecks, fileUrl } from "@/lib/decks";
import { listRuns } from "@/lib/runs";
import Topbar from "./topbar";

export const dynamic = "force-dynamic";

function ago(ms: number) {
  const s = Math.max(1, Math.round((Date.now() - ms) / 1000));
  if (s < 3600) return `${Math.round(s / 60)}m ago`;
  if (s < 86400) return `${Math.round(s / 3600)}h ago`;
  return `${Math.round(s / 86400)}d ago`;
}

export default async function Dashboard() {
  const [decks, runs] = await Promise.all([listDecks(), listRuns()]);
  const deckSlugs = new Set(decks.map((d) => d.slug));
  const open = runs.filter((r) => !deckSlugs.has(r.slug));
  const pages = decks.reduce((n, d) => n + d.variants.reduce((m, v) => m + v.pages.length, 0), 0);
  const directions = decks.reduce((n, d) => n + d.variants.length, 0);
  const latest = decks[0];

  return (
    <>
      <Topbar
        trail={[{ label: "decks" }]}
        action={
          <Link href="/studio/new" className="btn btn--acid btn--sm">
            + New deck
          </Link>
        }
      />
      <div className="page">
        <div className="page-head">
          <div>
            <p className="label">
              <b>■</b> your decks
            </p>
            <h1>Decks</h1>
            <p>Everything the engine has made on this machine.</p>
          </div>
        </div>

        <div className="stats">
          <div className="stat">
            <span className="label">Decks</span>
            <strong>{decks.length}</strong>
          </div>
          <div className="stat">
            <span className="label">Designs</span>
            <strong>
              {directions} <small>{directions === 1 ? "direction" : "directions"}</small>
            </strong>
          </div>
          <div className="stat">
            <span className="label">Pages rendered</span>
            <strong>{pages}</strong>
          </div>
          <div className="stat">
            <span className="label">Last deck</span>
            <strong>{latest ? <small style={{ fontSize: 14, color: "var(--text)" }}>{ago(latest.updatedAt)}</small> : "—"}</strong>
          </div>
        </div>

        {open.length > 0 && (
          <section className="runs-open">
            <p className="label" style={{ marginBottom: 12 }}>
              <b>■</b> in progress
            </p>
            <ul>
              {open.map((r) => (
                <li key={r.slug}>
                  <Link href={`/studio/runs/${r.slug}`}>
                    <span className={r.status === "error" ? "dot dot--off" : r.status === "running" ? "dot" : "dot dot--idle"} />
                    <strong>{r.title}</strong>
                    <span>
                      {r.status === "running" ? "working" : r.status === "waiting" ? "waiting for you" : r.status}
                    </span>
                    <span>{ago(r.updatedAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {decks.length === 0 ? (
          <div className="empty">
            <p>Make your first deck. It takes a short interview and a few decisions.</p>
            <p style={{ marginTop: 20 }}>
              <Link href="/studio/new" className="btn btn--acid">
                Generate a deck →
              </Link>
            </p>
          </div>
        ) : (
          <div className="grid">
            <Link href="/studio/new" className="card card--new">
              <b>+</b>
              New deck
            </Link>
            {decks.map((d) => {
              const v = d.variants[0];
              return (
                <Link key={d.slug} href={`/studio/decks/${d.slug}`} className="card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={fileUrl(d.slug, v.pages[0])} alt={`${d.title} cover`} loading="lazy" />
                  <div className="card-body">
                    <div className="card-row">
                      <span className={d.kind === "project" ? "tag tag--acid" : "tag"}>{d.kind}</span>
                      <div className="swatches">
                        {v.palette.slice(0, 4).map((c) => (
                          <span key={c} style={{ background: c }} />
                        ))}
                      </div>
                    </div>
                    <h3>{d.title}</h3>
                    <p>
                      {d.variants.map((x) => x.name).join(" + ")} · {v.pages.length} pages · {ago(d.updatedAt)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
