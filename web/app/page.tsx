import Link from "next/link";
import { listDecks, fileUrl } from "@/lib/decks";
import "./landing.css";

export const dynamic = "force-dynamic";

const STEPS = [
  ["Interview", "A few questions about what you built, who it's for and what changed. Or just an idea."],
  ["Outline", "Seven pages, with sections picked from what your project actually supports. You approve it first."],
  ["Design", "Fresh directions every time: fonts, palette and one signature move. No themes, no templates."],
  ["Visuals", "Infographics, either illustrated as labelled diagrams, generated as full pictures, or a mix."],
  ["Render", "A checked PDF and page images, plus a caption written in your voice."],
];

const RULES = [
  ["No templates", "Every deck starts from a blank page. Past decks set the bar, they never get copied."],
  ["Exactly 7 pages", "Cover, five content pages, thank you. A fixed shape keeps the story tight."],
  ["Infographics, not screenshots", "Ideas become diagrams. Illustrated, generated or both, page by page."],
  ["Your voice", "Hook, problem, what you built, a thesis to end on. No hashtags, no buzzwords."],
  ["Any model", "The engine is plain instructions and scripts. Run it on whatever agent you use."],
];

export default async function Landing() {
  const decks = (await listDecks()).filter((d) => d.kind === "explainer");

  return (
    <div className="lp">
      <header className="lp-nav">
        <Link href="/" className="brand">
          <span className="dot" /> content_engine
        </Link>
        <nav>
          <a href="#output">Output</a>
          <a href="#how">How it works</a>
          <a href="#rules">Rules</a>
          <Link href="/studio" className="btn btn--sm">
            Open studio
          </Link>
        </nav>
      </header>

      <section className="hero">
        <div>
          <p className="label">
            <b>[v0.1]</b> &nbsp;local build · runs on your own subscription
          </p>
          <h1>
            Turn what you built into a post people read
            <span className="cursor" aria-hidden="true" />
          </h1>
          <p className="lede">
            Content Engine interviews you, plans the story, designs a deck from scratch and writes the caption.{" "}
            <em>7 pages. PDF and page images.</em> Ready for LinkedIn, X and everywhere else you post.
          </p>
          <div className="cta-row">
            <Link href="/studio/new" className="btn btn--acid">
              Generate a deck →
            </Link>
            <Link href="/studio" className="btn">
              Open studio
            </Link>
          </div>
        </div>

        <div className="term" aria-label="Example run">
          <div className="term-bar">
            <span>~/content-engine</span>
            <span>run 0412</span>
          </div>
          <pre>
            <span className="cmd">$ content-engine new ./agentic-engineering</span>
            {"\n"}› interview ........ 6 answers
            {"\n"}› outline .......... 7 pages approved
            {"\n"}› design ........... 5 fresh directions
            {"\n"}› visuals .......... illustrated + generated
            {"\n"}› render ........... deck.pdf · caption.md
            {"\n"}
            <span className="ok">✓ qa passed · 0 overflow · 0 missing fonts</span>
          </pre>
        </div>
      </section>

      {decks.length > 0 && (
        <section className="sec" id="output">
          <div className="sec-head">
            <div>
              <p className="label">
                <b>01</b> / output
              </p>
              <h2>Nothing here shares a design</h2>
            </div>
            <p>Every deck below came out of the same engine. Different fonts, palettes and signature moves each time.</p>
          </div>
          <div className="show">
            {decks.flatMap((d) =>
              d.variants.map((v) => (
                <Link key={d.slug + v.folder} href={`/studio/decks/${d.slug}${v.folder ? `?v=${v.folder}` : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={fileUrl(d.slug, v.pages[0])} alt={`${d.title} cover`} loading="lazy" />
                  <div className="show-meta">
                    <div>
                      {d.title}
                      <small>{v.name}</small>
                    </div>
                    <div className="swatches">
                      {v.palette.slice(0, 4).map((c) => (
                        <span key={c} style={{ background: c }} />
                      ))}
                    </div>
                  </div>
                </Link>
              )),
            )}
          </div>
        </section>
      )}

      <section className="sec" id="how">
        <div className="sec-head">
          <div>
            <p className="label">
              <b>02</b> / how it works
            </p>
            <h2>Five steps, one deck</h2>
          </div>
          <p>You answer questions and make the calls. The engine does the planning, design and rendering.</p>
        </div>
        <div className="steps">
          {STEPS.map(([title, body], i) => (
            <div className="step" key={title}>
              <span className="n">[0{i + 1}]</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" id="rules">
        <div className="sec-head">
          <div>
            <p className="label">
              <b>03</b> / house rules
            </p>
            <h2>What it won&apos;t do</h2>
          </div>
        </div>
        <ul className="rules">
          {RULES.map(([title, body], i) => (
            <li key={title}>
              <span>0{i + 1}</span>
              <strong>{title}</strong>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="closing">
        <h2>
          content
          <br />
          engine<span className="acid">.</span>
        </h2>
        <div className="closing-row">
          <span>Local build. Your decks stay on this machine.</span>
          <a href="https://github.com/karanpaliwallll/content-engine" target="_blank" rel="noreferrer">
            Source on GitHub ↗
          </a>
        </div>
      </footer>
    </div>
  );
}
