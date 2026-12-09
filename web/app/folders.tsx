import Link from "next/link";
import type { CSSProperties } from "react";
import { fileUrl, type Deck } from "@/lib/decks";

const date = (ms: number) =>
  new Date(ms).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();

/**
 * The landing page's output showcase: a stack of folders, one per deck design.
 * Each folder takes its deck's own colours; folders stick and slide over each other
 * as you scroll, and their tabs step to the right so earlier ones stay visible.
 */
export default function Folders({ decks }: { decks: Deck[] }) {
  const items = decks.flatMap((d) => d.variants.map((v) => ({ deck: d, v })));
  const last = Math.max(items.length - 1, 1);

  return (
    <ol className="folders" style={{ "--last": last } as CSSProperties}>
      {items.map(({ deck, v }, i) => {
        const href = `/studio/decks/${deck.slug}${v.folder ? `?v=${v.folder}` : ""}`;
        const style = {
          "--i": i,
          "--ground": v.colors.ground,
          "--ink": v.colors.ink,
          "--accent": v.colors.accent,
        } as CSSProperties;
        return (
          <li key={deck.slug + v.folder} className="folder" data-dark={v.colors.dark} style={style}>
            <span className="folder-tab">
              <i aria-hidden="true" />
              Deck {String(i + 1).padStart(2, "0")}
            </span>
            <div className="folder-body">
              <div className="folder-text">
                <p className="folder-meta">
                  <i aria-hidden="true" /> {date(deck.updatedAt)} · {deck.kind}
                </p>
                <h3>{deck.title}</h3>
                {deck.subtitle && <p className="folder-sub">{deck.subtitle}</p>}
                <dl className="folder-facts">
                  <div>
                    <dt>Design</dt>
                    <dd>{v.name}</dd>
                  </div>
                  {v.display && (
                    <div>
                      <dt>Type</dt>
                      <dd>
                        {v.display}
                        {v.text ? ` + ${v.text}` : ""}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt>Palette</dt>
                    <dd className="folder-swatches">
                      {v.palette.slice(0, 5).map((c) => (
                        <span key={c} style={{ background: c }} />
                      ))}
                    </dd>
                  </div>
                </dl>
                <Link href={href} className="folder-link">
                  View deck <span aria-hidden="true">↗</span>
                </Link>
              </div>

              <Link href={href} className="folder-art" aria-label={`Open ${deck.title}`} tabIndex={-1}>
                {v.pages[1] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="folder-back" src={fileUrl(deck.slug, v.pages[1])} alt="" loading="lazy" />
                )}
                <span className="folder-front">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={fileUrl(deck.slug, v.pages[0])} alt={`${deck.title} cover`} loading="lazy" />
                </span>
              </Link>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
