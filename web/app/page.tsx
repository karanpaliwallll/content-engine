import Link from "next/link";
import { fileUrl, listDecks } from "@/lib/decks";
import LandingNav from "./landing-nav";
import Folders from "./folders";
import "./landing.css";

export const dynamic = "force-dynamic";

const REPO = "https://github.com/karanpaliwallll/content-engine";

const PLATFORMS = ["LinkedIn", "X", "Threads", "Instagram", "Bluesky", "Mastodon", "Medium", "Substack"];

const OUTLINE = [
  ["01", "Cover", "Agentic Engineering."],
  ["02", "Problem", "Ask, accept, hope."],
  ["03", "Definition", "Agents write it. You engineer it."],
  ["04", "How it works", "From typist to architect."],
  ["05", "Principles", "Proof over vibes."],
  ["06", "Principles", "The agent can type. It can't care."],
  ["07", "Closing", "Thank you."],
];

const RULES = [
  ["No templates", "Every deck starts from a blank page. Past decks set the bar, they never get copied."],
  ["Exactly 7 pages", "Cover, five content pages, thank you. A fixed shape keeps the story tight."],
  ["Infographics, not screenshots", "Ideas become diagrams. Illustrated, generated or both, page by page."],
  ["Your voice", "Hook, problem, what you built, a thesis to end on. No hashtags, no buzzwords."],
  ["Any model", "The engine is plain instructions and scripts. Run it on whatever agent you use."],
];

const MODES = [
  {
    eyebrow: "Diagrams",
    name: "Illustrated",
    line: "Labelled diagrams, built in code.",
    points: ["Flows, timelines and comparisons", "Labels stay exact and editable", "Set in the deck's own fonts", "No image model needed"],
  },
  {
    eyebrow: "Both",
    name: "Mix",
    badge: "Page by page",
    line: "Diagrams where facts matter, pictures where mood does.",
    points: ["Both modes in one deck", "You choose for each page", "One palette across both", "Asked every time, never assumed"],
    featured: true,
  },
  {
    eyebrow: "Pictures",
    name: "Generated",
    line: "Full pictures from a prompt, labels on top.",
    points: ["Model-drawn SVG by default", "Image-model key is optional", "Labels stay real text", "No client names in prompts"],
  },
];

function Platforms() {
  return (
    <section className="strip" aria-label="Platforms">
      <p>Made for LinkedIn, X and everywhere else you post</p>
      <div className="marquee">
        <div className="marquee-track">
          {[...PLATFORMS, ...PLATFORMS].map((p, i) => (
            <span key={i} aria-hidden={i >= PLATFORMS.length}>
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Head({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {sub && <p className="head-sub">{sub}</p>}
    </div>
  );
}

export default async function Landing() {
  const decks = (await listDecks()).filter((d) => d.kind === "explainer");
  const art = decks.flatMap((d) => d.variants.slice(0, 1).map((v) => ({ slug: d.slug, page: v.pages[3] ?? v.pages[1] })));
  const accents = [...new Set(decks.flatMap((d) => d.variants.flatMap((v) => [v.colors.accent, v.colors.ground])))].slice(0, 8);

  const docs = [
    { tag: "Sections", title: "Section library", href: `${REPO}/blob/main/skill/references/section-library.md` },
    { tag: "Fonts", title: "Font registry", href: `${REPO}/blob/main/skill/fonts/registry.json` },
    { tag: "Plan", title: "Plan and decisions", href: `${REPO}/blob/main/docs/PLAN.md` },
  ];

  return (
    <div className="lp">
      <LandingNav />

      {/* hero */}
      <section className="hero">
        <h1>
          Turn what you built into a post people{" "}
          <span className="nowrap">
            read
            <span className="cursor" aria-hidden="true" />
          </span>
        </h1>
        <p className="lede">
          Content Engine interviews you, plans the story, designs a deck from scratch and writes the caption. Seven
          pages, a PDF and page images, ready for LinkedIn, X and everywhere else you post.
        </p>
        <div className="pills">
          <Link href="/studio/new" className="pill pill--acid">
            Generate a deck
          </Link>
          <a href="#output" className="pill">
            See the output
          </a>
        </div>
        <div className="shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/landing/studio.png" alt="The studio showing the Agentic Engineering deck and its caption" />
        </div>
      </section>

      <Platforms />

      {/* output: unchanged */}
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
          <Folders decks={decks} />
        </section>
      )}

      {/* how it works: two split rows */}
      <section className="block" id="how">
        <div className="split">
          <div className="media">
            <div className="panel outline">
              <div className="panel-bar">
                <span>Outline</span>
                <span className="chip chip--acid">Approved</span>
              </div>
              <ol>
                {OUTLINE.map(([n, section, title]) => (
                  <li key={n}>
                    <span className="n">{n}</span>
                    <span className="t">{title}</span>
                    <span className="chip">{section}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="copy">
            <p className="eyebrow">Interview and outline</p>
            <h2>It asks before it writes</h2>
            <p>
              <b>A few questions, then a plan.</b> What you built, who it&apos;s for and what changed. Sections are
              picked from what your project actually supports, and nothing gets designed until you approve the outline.
            </p>
            <Link href="/studio/new" className="pill pill--acid">
              Generate a deck
            </Link>
            <ul className="tags">
              <li>Interview</li>
              <li>Sections</li>
              <li>Outline</li>
              <li>Your approval</li>
            </ul>
          </div>
        </div>

        <div className="split split--flip">
          <div className="copy">
            <p className="eyebrow">Design and render</p>
            <h2>A fresh design, a checked PDF</h2>
            <p>
              <b>New every time.</b> You see font specimens and directions first, then pick one. The engine renders
              seven pages, checks every one for overflow and missing fonts, and writes the caption in your voice.
            </p>
            <Link href="/studio/new" className="pill pill--acid">
              Generate a deck
            </Link>
            <ul className="tags">
              <li>Font specimens</li>
              <li>Palette</li>
              <li>Infographics</li>
              <li>QA check</li>
            </ul>
          </div>
          <div className="media">
            <div className="panel term">
              <div className="panel-bar">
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
          </div>
        </div>
      </section>

      {/* features bento */}
      <section className="block">
        <Head
          eyebrow="Features"
          title={
            <>
              Built for builders,
              <br />
              kept out of your way
            </>
          }
          sub="Everything a post needs, and nothing you have to set up twice"
        />
        <div className="bento">
          <article className="card card--big">
            <div className="card-art">
              <div className="dots">
                {accents.map((c) => (
                  <span key={c} style={{ background: c }} />
                ))}
              </div>
              <div className="toggle-row">
                <span className="switch" aria-hidden="true" />
                Reuse a saved theme
                <span className="never">never</span>
              </div>
            </div>
            <p>
              <b>No saved themes.</b> Every deck gets its own fonts, palette and one signature move, so nothing you
              post looks like the last one.
            </p>
          </article>
          <article className="card card--big">
            <div className="card-art">
              <div className="tiles">
                {[...PLATFORMS.slice(0, 5), ...PLATFORMS.slice(0, 5)].map((p, i) => (
                  <span key={i} className={i % 3 === 1 ? "tile tile--acid" : "tile"} aria-hidden="true">
                    {p.slice(0, 2)}
                  </span>
                ))}
              </div>
            </div>
            <p>
              <b>Ready for every feed.</b> A 16:9 PDF for carousels and documents, page images for everything else,
              and a caption to paste.
            </p>
          </article>
          <article className="card">
            <span className="icon" aria-hidden="true">◇</span>
            <h3>Illustrated or generated</h3>
            <p>Each infographic is a labelled diagram, a full generated picture, or a mix. You pick page by page.</p>
          </article>
          <article className="card">
            <span className="icon" aria-hidden="true">¶</span>
            <h3>Writes in your voice</h3>
            <p>Hook, problem, what you built and a thesis to end on. No hashtags, no buzzwords.</p>
          </article>
          <article className="card">
            <span className="icon" aria-hidden="true">⌘</span>
            <h3>Runs on your subscription</h3>
            <p>Generation goes through your signed-in agent. No API keys to buy, and decks stay on your machine.</p>
          </article>
        </div>
      </section>

      {/* house rules: quote and marquee */}
      <section className="block quote-block" id="rules">
        <blockquote>&ldquo;Past decks set the bar. They never get copied.&rdquo;</blockquote>
        <div className="byline">
          <span className="avatar" aria-hidden="true" />
          <strong>House rule 01</strong>
          <span>Content Engine</span>
        </div>
        <div className="marquee marquee--cards">
          <div className="marquee-track">
            {[...RULES, ...RULES].map(([title, body], i) => (
              <article key={i} className="rule" aria-hidden={i >= RULES.length}>
                <p>&ldquo;{body}&rdquo;</p>
                <div className="byline byline--sm">
                  <span className="avatar" aria-hidden="true">
                    {String((i % RULES.length) + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <strong>{title}</strong>
                    <span>House rule</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* infographic modes */}
      <section className="block">
        <Head
          eyebrow="Infographics"
          title={
            <>
              Pick how each idea
              <br />
              gets drawn
            </>
          }
        />
        <div className="modes">
          {MODES.map((m) => (
            <article key={m.name} className={m.featured ? "mode mode--featured" : "mode"}>
              <p className="mode-top">
                {m.eyebrow}
                {m.badge && <span className="chip chip--acid">{m.badge}</span>}
              </p>
              <h3>{m.name}</h3>
              <p className="mode-line">{m.line}</p>
              <ul>
                {m.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Link href="/studio/new" className={m.featured ? "pill pill--acid" : "pill"}>
                Generate a deck
              </Link>
            </article>
          ))}
        </div>
      </section>

      <Platforms />

      {/* under the hood */}
      <section className="block">
        <Head
          eyebrow="Under the hood"
          title={
            <>
              Plain files any
              <br />
              agent can read
            </>
          }
        />
        <a className="feature" href={`${REPO}/blob/main/skill/SKILL.md`} target="_blank" rel="noreferrer">
          {art[0]?.page && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={fileUrl(art[0].slug, art[0].page)} alt="" loading="lazy" />
          )}
          <div>
            <h3>The skill behind the app</h3>
            <p>
              Step-by-step instructions plus Node scripts. Claude Code, Codex, Cursor or Gemini CLI can run the same
              steps this studio does.
            </p>
            <div className="feature-foot">
              <span className="byline byline--sm">
                <span className="avatar" aria-hidden="true">md</span>
                <span>
                  <strong>skill/SKILL.md</strong>
                  <span>Start here</span>
                </span>
              </span>
              <span className="chip chip--acid">Must read</span>
            </div>
          </div>
        </a>
        <div className="docs">
          {docs.map((d, i) => {
            const a = art[i + 1] ?? art[i];
            return (
              <a key={d.title} className="doc" href={d.href} target="_blank" rel="noreferrer">
                {a?.page && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={fileUrl(a.slug, a.page)} alt="" loading="lazy" />
                )}
                <div>
                  <h3>{d.title}</h3>
                  <span className="chip">{d.tag}</span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* stay in the loop */}
      <section className="block">
        <Head eyebrow="Open source" title="Stay in the loop" />
        <div className="loop">
          <article className="card">
            <div className="loop-top">
              <span className="icon" aria-hidden="true">{"</>"}</span>
              <span className="chip">MIT licence</span>
            </div>
            <h3>GitHub</h3>
            <p>Read the code, follow new features, open an issue or fork the skill.</p>
            <a className="pill" href={REPO} target="_blank" rel="noreferrer">
              View the repo
            </a>
          </article>
          <article className="card">
            <div className="loop-top">
              <span className="icon" aria-hidden="true">/</span>
              <span className="chip">Any agent</span>
            </div>
            <h3>The skill</h3>
            <p>Point your agent at the skill folder and it runs the same steps as this app, no studio needed.</p>
            <a className="pill" href={`${REPO}/tree/main/skill`} target="_blank" rel="noreferrer">
              Read the skill
            </a>
          </article>
        </div>
      </section>

      {/* closing call */}
      <section className="final">
        <h2>Ready to make one?</h2>
        <p>Bring a project, or just an idea.</p>
        <Link href="/studio/new" className="pill pill--acid">
          Generate a deck
        </Link>
      </section>

      <footer className="foot">
        <div className="foot-card">
          <div className="foot-main">
            <div>
              <Link href="/" className="brand">
                <span className="dot" /> content_engine
              </Link>
              <p>Turns what you built into a deck and a caption. Runs on your own subscription.</p>
              <a className="foot-icon" href={REPO} target="_blank" rel="noreferrer" aria-label="Source on GitHub">
                {"</>"}
              </a>
            </div>
            <nav aria-label="Pages">
              <p>Pages</p>
              <a href="#output">Output</a>
              <a href="#how">How it works</a>
              <a href="#rules">Rules</a>
            </nav>
            <nav aria-label="Studio">
              <p>Studio</p>
              <Link href="/studio">Decks</Link>
              <Link href="/studio/new">New deck</Link>
              <Link href="/studio/settings">Settings</Link>
            </nav>
          </div>
          <div className="foot-row">
            <span>© 2026 Content Engine</span>
            <span>Local build. Your decks stay on this machine.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
