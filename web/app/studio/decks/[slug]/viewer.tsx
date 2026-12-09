"use client";

import { useCallback, useEffect, useState } from "react";

export default function Viewer({ pages, title }: { pages: string[]; title: string }) {
  const [i, setI] = useState(0);
  const go = useCallback((d: number) => setI((n) => (n + d + pages.length) % pages.length), [pages.length]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement | null;
      if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="stage">
      <div className="stage-main">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={pages[i]} alt={`${title}, page ${i + 1}`} />
        <span className="stage-count">
          {pad(i + 1)} / {pad(pages.length)}
        </span>
      </div>
      <div className="stage-nav">
        <span>← → to flip pages</span>
        <div>
          <button className="btn btn--sm" onClick={() => go(-1)} aria-label="Previous page">
            ←
          </button>
          <button className="btn btn--sm" onClick={() => go(1)} aria-label="Next page">
            →
          </button>
        </div>
      </div>
      <div className="thumbs" style={{ gridTemplateColumns: `repeat(${Math.max(pages.length, 7)}, minmax(0, 1fr))` }}>
        {pages.map((src, n) => (
          <button key={src} onClick={() => setI(n)} aria-current={n === i} aria-label={`Page ${n + 1}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
