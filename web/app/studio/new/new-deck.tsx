"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import CopyButton from "../copy-button";

type Kind = "project" | "idea";

const FLOW = [
  ["Brief", "What you built, or the idea"],
  ["Outline", "7 pages, you approve"],
  ["Design", "Fresh directions + fonts"],
  ["Visuals", "Illustrated, generated or mix"],
  ["Render", "PDF, pages and caption"],
];

const PROJECT_FIELDS = [
  ["what", "What it is", "An n8n workflow that reads supplier invoices from Gmail and fills the accounts sheet", true],
  ["who", "Who it's for", "A 4-person finance team drowning in PDFs"],
  ["pain", "The pain", "Two hours a day copying totals by hand, and mistakes nobody caught"],
  ["how", "How it works", "Gmail trigger → PDF parser → match by sender → write row → Slack summary"],
  ["results", "Real results", "Only numbers you can back up. Leave empty if there aren't any yet"],
  ["broke", "What broke", "Invoices got paired with the wrong rows until matching used the sender too"],
  ["next", "What's next", "Handle scanned invoices"],
] as const;

const IDEA_FIELDS = [
  ["what", "The idea", "Agentic engineering: what comes after vibe coding", true],
  ["who", "Who it's for", "Builders who ship with AI agents"],
  ["pain", "The problem it answers", "AI-written code that nobody reads or tests"],
  ["how", "How you'd explain it", "Agents write, people engineer: goals, checks, review"],
] as const;

export default function NewDeck({
  owner,
  engineReady,
  engineNote,
}: {
  owner?: string;
  engineReady: boolean;
  engineNote: string;
}) {
  const router = useRouter();
  const [kind, setKind] = useState<Kind>("project");
  const [title, setTitle] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});
  const [thesis, setThesis] = useState("");
  const [context, setContext] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");
  const shots = useMemo(() => files.map((f) => f.name), [files]);

  const fields = kind === "project" ? PROJECT_FIELDS : IDEA_FIELDS;

  const brief = useMemo(() => {
    const lines = [
      `# Brief: ${title.trim() || "Untitled"}`,
      "",
      `- Case: ${kind === "project" ? "1 (real project)" : "2 (idea / explainer)"}`,
      owner ? `- Owner: ${owner}` : "",
      "",
      ...fields.flatMap(([key, label]) => (values[key]?.trim() ? [`## ${label}`, values[key].trim(), ""] : [])),
      thesis.trim() ? `## One-line thesis\n${thesis.trim()}\n` : "",
      context.trim() ? `## Context\n${context.trim()}\n` : "",
      shots.length ? `## Screenshots\n${shots.map((s) => `- ${s}`).join("\n")}\n` : "",
    ];
    return lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n").trim() + "\n";
  }, [kind, title, values, thesis, context, shots, fields, owner]);

  function set(key: string, v: string) {
    setValues((s) => ({ ...s, [key]: v }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: "" }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    const next: Record<string, string> = {};
    if (!title.trim()) next.title = "Give it a working title.";
    if (!values.what?.trim()) next.what = kind === "project" ? "Say what you built." : "Describe the idea.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // No signed-in engine: hand over the brief to paste into an agent instead.
    if (!engineReady) {
      setDone(true);
      return;
    }

    setBusy(true);
    try {
      const body = new FormData();
      body.set("title", title.trim());
      body.set("brief", brief);
      if (kind === "project") files.forEach((f) => body.append("screenshots", f));
      const res = await fetch("/api/runs", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Couldn't start the engine.");
      router.push(`/studio/runs/${data.slug}`);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Couldn't start the engine.");
      setBusy(false);
    }
  }

  return (
    <div className="nd">
      <ol className="nd-rail" aria-label="Steps">
        {FLOW.map(([name, sub], i) => (
          <li key={name} data-state={i === 0 ? (done ? "done" : "active") : i === 1 && done ? "active" : "todo"}>
            <span className="nd-n">0{i + 1}</span>
            <div>
              <strong>{name}</strong>
              <small>{sub}</small>
            </div>
          </li>
        ))}
      </ol>

      {!done ? (
        <form className="nd-form" onSubmit={submit} noValidate>
          <div className="nd-kind" role="radiogroup" aria-label="What are you posting about?">
            {(
              [
                ["project", "Something I built", "Real project, real screenshots"],
                ["idea", "An idea or topic", "Explainer, labelled as a concept"],
              ] as const
            ).map(([k, label, sub]) => (
              <button
                type="button"
                role="radio"
                aria-checked={kind === k}
                key={k}
                onClick={() => setKind(k)}
              >
                <span className="nd-radio" />
                <span>
                  {label}
                  <small>{sub}</small>
                </span>
              </button>
            ))}
          </div>

          <label className="field">
            <span className="label">Working title</span>
            <input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((x) => ({ ...x, title: "" }));
              }}
              placeholder={kind === "project" ? "Invoice scraper" : "Agentic engineering"}
              aria-invalid={!!errors.title}
            />
            {errors.title && <em className="err">{errors.title}</em>}
          </label>

          <div className="field-grid">
            {fields.map(([key, label, ph]) => (
              <label className="field" key={key}>
                <span className="label">{label}</span>
                <textarea
                  rows={key === "what" || key === "how" ? 3 : 2}
                  value={values[key] ?? ""}
                  onChange={(e) => set(key, e.target.value)}
                  placeholder={ph}
                  aria-invalid={!!errors[key]}
                />
                {errors[key] && <em className="err">{errors[key]}</em>}
              </label>
            ))}
          </div>

          <label className="field">
            <span className="label">One-line thesis</span>
            <input
              value={thesis}
              onChange={(e) => setThesis(e.target.value)}
              placeholder="The AI didn't take the job. It moved the job up a level."
            />
          </label>

          <label className="field">
            <span className="label">Anything else: README, notes, links</span>
            <textarea rows={5} value={context} onChange={(e) => setContext(e.target.value)} placeholder="Paste it here. The engine reads this first and only asks for what's missing." />
          </label>

          {kind === "project" && (
            <label className="field drop">
              <span className="label">Screenshots</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
              />
              <span className="drop-box">
                {shots.length ? (
                  <>
                    <b>{shots.length}</b> selected: {shots.join(", ")}
                  </>
                ) : (
                  <>
                    <b>+</b> Drop screenshots or click to pick. Each one gets a page or becomes a diagram.
                  </>
                )}
              </span>
            </label>
          )}

          {!engineReady && (
            <div className="notice">
              <span className="dot dot--off" />
              <div>
                <strong>The engine isn&apos;t ready.</strong>
                <p>{engineNote} Until then, Continue gives you the brief to paste into an agent.</p>
              </div>
            </div>
          )}

          {formError && (
            <p className="err" role="alert">
              {formError}
            </p>
          )}

          <div className="nd-actions">
            <span className="label">Next: the engine plans a 7-page outline for you to approve</span>
            <button type="submit" className="btn btn--acid" disabled={busy}>
              {busy ? "Starting the engine…" : engineReady ? "Generate →" : "Continue →"}
            </button>
          </div>
        </form>
      ) : (
        <div className="nd-form">
          <div className="notice">
            <span className="dot dot--idle" />
            <div>
              <strong>Brief ready. The engine isn&apos;t signed in.</strong>
              <p>
                {engineNote} Or copy the brief and run <code>/content-engine</code> in any agent with it.
              </p>
            </div>
          </div>
          <section className="panel">
            <div className="panel-head">
              <span className="label">brief.md</span>
              <CopyButton text={brief} label="Copy brief" />
            </div>
            <pre className="panel-body brief">{brief}</pre>
          </section>
          <div className="nd-actions">
            <button type="button" className="btn" onClick={() => setDone(false)}>
              ← Edit brief
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
