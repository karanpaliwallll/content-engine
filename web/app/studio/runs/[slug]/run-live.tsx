"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import CopyButton from "../../copy-button";
import RichText from "./rich-text";

type Step = { name: string; state: "done" | "active" | "todo" };
type Run = {
  slug: string;
  status: "running" | "waiting" | "error" | "stopped";
  startedAt: number;
  updatedAt: number;
  turns: { role: "user" | "agent"; text: string; at: number }[];
  activity: { text: string; at: number }[];
  error?: string;
  steps: Step[];
  files: {
    outline?: string;
    caption?: string;
    directions: string[];
    pages: string[];
    pdf?: string;
    delivered: boolean;
  };
};

const fileUrl = (slug: string, rel: string, v?: number) =>
  `/api/decks/${slug}/file/${rel.split("/").map(encodeURIComponent).join("/")}${v ? `?v=${v}` : ""}`;

function clock(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function RunLive({ slug }: { slug: string }) {
  const [run, setRun] = useState<Run | null>(null);
  const [loadError, setLoadError] = useState("");
  const [reply, setReply] = useState("");
  const [replyError, setReplyError] = useState("");
  const [sending, setSending] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const threadEnd = useRef<HTMLDivElement>(null);
  const lastTurns = useRef(0);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/runs/${slug}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Couldn't load the run.");
      setRun(data);
      setLoadError("");
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Couldn't load the run.");
    }
  }, [slug]);

  const running = run?.status === "running";

  useEffect(() => {
    const first = setTimeout(load, 0);
    const id = setInterval(load, running ? 1500 : 6000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [load, running]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!run) return;
    if (run.turns.length !== lastTurns.current) {
      lastTurns.current = run.turns.length;
      threadEnd.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [run]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!reply.trim()) {
      setReplyError("Write a reply first.");
      return;
    }
    setSending(true);
    setReplyError("");
    try {
      const res = await fetch(`/api/runs/${slug}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: reply.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Couldn't send that.");
      setReply("");
      await load();
    } catch (err) {
      setReplyError(err instanceof Error ? err.message : "Couldn't send that.");
    } finally {
      setSending(false);
    }
  }

  async function stop() {
    await fetch(`/api/runs/${slug}/stop`, { method: "POST" }).catch(() => {});
    await load();
  }

  if (!run) {
    return <p className="label">{loadError || "Loading the run…"}</p>;
  }

  const v = run.updatedAt;
  const lastActivity = run.activity[run.activity.length - 1];
  // Every turn starts with a message from you, so the last one marks when this turn began.
  const turnStartedAt = [...run.turns].reverse().find((t) => t.role === "user")?.at ?? now;
  const statusLine =
    run.status === "running"
      ? `working · ${clock(now - turnStartedAt)}`
      : run.status === "waiting"
        ? run.files.delivered
          ? "deck delivered · ask for changes any time"
          : "waiting for your answer"
        : run.status === "stopped"
          ? "stopped · send a message to carry on"
          : "something went wrong";

  return (
    <div className="run">
      <div className="run-main">
        <ol className="run-steps" aria-label="Progress">
          {run.steps.map((s, i) => (
            <li key={s.name} data-state={s.state}>
              <span>{s.state === "done" ? "✓" : `0${i + 1}`}</span> {s.name}
            </li>
          ))}
        </ol>

        <div className="run-status" data-status={run.status}>
          <span className={run.status === "error" ? "dot dot--off" : run.status === "running" ? "dot pulse" : "dot"} />
          <span>{statusLine}</span>
          {running && (
            <button className="btn btn--sm" onClick={stop}>
              Stop
            </button>
          )}
        </div>

        <div className="thread">
          {run.turns.map((t, i) =>
            i === 0 ? (
              <details key={i} className="msg msg--brief">
                <summary>
                  <span className="label">You · brief</span>
                </summary>
                <div className="msg-body">{t.text}</div>
              </details>
            ) : (
              <div key={i} className={`msg msg--${t.role}`}>
                <span className="label">{t.role === "agent" ? <b>engine</b> : "you"}</span>
                <div className="msg-body">{t.role === "agent" ? <RichText text={t.text} /> : t.text}</div>
              </div>
            ),
          )}

          {running && (
            <div className="msg msg--agent msg--live">
              <span className="label">
                <b>engine</b> · working
              </span>
              <div className="msg-body live">
                {lastActivity ? lastActivity.text : "Reading the skill and your brief…"}
                <span className="cursor" aria-hidden="true" />
              </div>
            </div>
          )}

          {run.status === "error" && run.error && (
            <div className="msg msg--error" role="alert">
              <span className="label">error</span>
              <div className="msg-body">{run.error}</div>
            </div>
          )}
          <div ref={threadEnd} />
        </div>

        <form className="reply" onSubmit={send}>
          <textarea
            rows={3}
            value={reply}
            onChange={(e) => {
              setReply(e.target.value);
              if (replyError) setReplyError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) send(e);
            }}
            placeholder={
              running
                ? "The engine is working. You can type your next answer now."
                : run.files.delivered
                  ? "Ask for a change: punchier headlines, swap page 3's infographic…"
                  : "Answer the engine. Approve, adjust, pick a direction…"
            }
            aria-invalid={!!replyError}
          />
          <div className="reply-row">
            {replyError ? <em className="err">{replyError}</em> : <span className="label">ctrl + enter to send</span>}
            <button type="submit" className="btn btn--acid btn--sm" disabled={running || sending}>
              {sending ? "Sending…" : "Send →"}
            </button>
          </div>
        </form>
      </div>

      <aside className="run-side">
        {run.files.delivered && (
          <section className="panel">
            <div className="panel-head">
              <span className="label">
                <b>■</b> delivered
              </span>
            </div>
            <div className="panel-body dl">
              <Link className="btn btn--acid btn--sm" href={`/studio/decks/${slug}`}>
                Open deck <span>→</span>
              </Link>
              {run.files.pdf && (
                <a className="btn btn--sm" href={`${fileUrl(slug, run.files.pdf)}?download`}>
                  Download PDF <span>↓</span>
                </a>
              )}
            </div>
          </section>
        )}

        {run.files.pages.length > 0 && (
          <section className="panel">
            <div className="panel-head">
              <span className="label">Pages</span>
              <span className="label">{run.files.pages.length}</span>
            </div>
            <div className="panel-body shots">
              {run.files.pages.map((p) => (
                <a key={p} href={fileUrl(slug, p, v)} target="_blank" rel="noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={fileUrl(slug, p, v)} alt={p} loading="lazy" />
                </a>
              ))}
            </div>
          </section>
        )}

        {run.files.directions.length > 0 && (
          <section className="panel">
            <div className="panel-head">
              <span className="label">Design directions</span>
              <span className="label">{run.files.directions.length}</span>
            </div>
            <div className="panel-body shots shots--big">
              {run.files.directions.map((p, i) => (
                <a key={p} href={fileUrl(slug, p, v)} target="_blank" rel="noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={fileUrl(slug, p, v)} alt={`Direction specimen ${i + 1}`} loading="lazy" />
                  <span className="label">{p.split("/").pop()}</span>
                </a>
              ))}
            </div>
          </section>
        )}

        {run.files.outline && (
          <section className="panel">
            <div className="panel-head">
              <span className="label">outline.md</span>
            </div>
            <pre className="panel-body doc">
              <RichText text={run.files.outline} />
            </pre>
          </section>
        )}

        {run.files.caption && (
          <section className="panel">
            <div className="panel-head">
              <span className="label">caption.md</span>
              <CopyButton text={run.files.caption.trim()} />
            </div>
            <pre className="panel-body doc">{run.files.caption.trim()}</pre>
          </section>
        )}

        <details className="panel activity" open={running}>
          <summary className="panel-head">
            <span className="label">Activity</span>
            <span className="label">{run.activity.length}</span>
          </summary>
          <ol className="panel-body">
            {run.activity
              .slice(-40)
              .reverse()
              .map((a, i) => (
                <li key={`${a.at}-${i}`}>
                  <time>{new Date(a.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })}</time>
                  <span>{a.text}</span>
                </li>
              ))}
            {run.activity.length === 0 && <li className="label">Nothing yet.</li>}
          </ol>
        </details>
      </aside>
    </div>
  );
}
