import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck, fileUrl } from "@/lib/decks";
import Topbar from "../../topbar";
import CopyButton from "../../copy-button";
import Viewer from "./viewer";

export const dynamic = "force-dynamic";

export default async function DeckPage({ params, searchParams }: PageProps<"/studio/decks/[slug]">) {
  const { slug } = await params;
  const { v } = await searchParams;
  const deck = await getDeck(slug);
  if (!deck) notFound();

  const variant = deck.variants.find((x) => x.folder === v) ?? deck.variants[0];
  const pages = variant.pages.map((p) => fileUrl(slug, p));

  return (
    <>
      <Topbar
        trail={[{ label: "decks", href: "/studio" }, { label: slug }]}
        action={
          variant.pdf ? (
            <a className="btn btn--acid btn--sm" href={`${fileUrl(slug, variant.pdf)}?download`}>
              Download PDF ↓
            </a>
          ) : undefined
        }
      />
      <div className="page">
        <div className="page-head">
          <div>
            <p className="label">
              <b>■</b> {deck.kind}
              {deck.label ? ` · ${deck.label}` : ""}
            </p>
            <h1>{deck.title}</h1>
            <p>
              {variant.name} · {variant.pages.length} pages
            </p>
          </div>
        </div>

        {deck.variants.length > 1 && (
          <div className="variants" aria-label="Design versions">
            {deck.variants.map((x) => (
              <Link
                key={x.folder}
                href={`/studio/decks/${slug}?v=${x.folder}`}
                aria-current={x.folder === variant.folder}
              >
                {x.name}
              </Link>
            ))}
          </div>
        )}

        <div className="viewer">
          <Viewer key={variant.folder} pages={pages} title={deck.title} />

          <div>
            {deck.caption && (
              <section className="panel">
                <div className="panel-head">
                  <span className="label">Caption</span>
                  <CopyButton text={deck.caption.trim()} />
                </div>
                <div className="panel-body caption">{deck.caption.trim()}</div>
              </section>
            )}

            <section className="panel">
              <div className="panel-head">
                <span className="label">Design</span>
              </div>
              <div className="panel-body">
                <dl className="meta">
                  <dt>Direction</dt>
                  <dd>{variant.name}</dd>
                  {variant.display && (
                    <>
                      <dt>Fonts</dt>
                      <dd>
                        {variant.display}
                        {variant.text ? ` + ${variant.text}` : ""}
                      </dd>
                    </>
                  )}
                  {variant.palette.length > 0 && (
                    <>
                      <dt>Palette</dt>
                      <dd className="swatches">
                        {variant.palette.map((c) => (
                          <span key={c} title={c} style={{ background: c, width: 22, height: 22 }} />
                        ))}
                      </dd>
                    </>
                  )}
                  {variant.signature && (
                    <>
                      <dt>Signature</dt>
                      <dd style={{ color: "var(--muted)" }}>{variant.signature}</dd>
                    </>
                  )}
                </dl>
              </div>
            </section>

            <section className="panel">
              <div className="panel-head">
                <span className="label">Files</span>
              </div>
              <div className="panel-body dl">
                {variant.pdf && (
                  <a className="btn btn--sm" href={fileUrl(slug, variant.pdf)} target="_blank" rel="noreferrer">
                    Open PDF <span>↗</span>
                  </a>
                )}
                <a className="btn btn--sm" href={pages[0]} target="_blank" rel="noreferrer">
                  Cover image <span>↗</span>
                </a>
              </div>
            </section>

            {deck.sources.length > 0 && (
              <section className="panel">
                <div className="panel-head">
                  <span className="label">Sources</span>
                </div>
                <div className="panel-body">
                  <ul className="links">
                    {deck.sources.map((s) => (
                      <li key={s}>
                        <a href={s} target="_blank" rel="noreferrer">
                          {s.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
