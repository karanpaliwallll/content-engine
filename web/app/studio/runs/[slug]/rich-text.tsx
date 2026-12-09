import { Fragment } from "react";

/**
 * Renders the small slice of Markdown the engine writes in its messages:
 * **bold**, `code` and "# heading" lines. Everything else stays plain text.
 * No HTML is ever interpreted.
 */
export default function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i, all) => {
        const heading = /^#{1,4}\s+(.*)$/.exec(line);
        const body = heading ? heading[1] : line;
        const parts = body.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((p, j) => {
          if (/^\*\*[^*]+\*\*$/.test(p)) return <strong key={j}>{p.slice(2, -2)}</strong>;
          if (/^`[^`]+`$/.test(p)) return <code key={j}>{p.slice(1, -1)}</code>;
          return <Fragment key={j}>{p}</Fragment>;
        });
        return (
          <Fragment key={i}>
            {heading ? <strong className="rt-h">{parts}</strong> : parts}
            {i < all.length - 1 && "\n"}
          </Fragment>
        );
      })}
    </>
  );
}
