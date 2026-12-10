import { Fragment, type CSSProperties } from "react";
import Accent from "./Accent";

type Segment = string | { text: string; accent: true };

/**
 * Splits text into words that rise out of a mask one after another on load.
 * Pure CSS: no JavaScript ships for the effect, and reduced-motion users see
 * the text immediately. Spaces stay outside the spans so screen readers and
 * copy/paste read the sentence normally.
 */
export default function SplitText({
  segments,
  delay = 0,
}: {
  segments: Segment[];
  delay?: number;
}) {
  let index = 0;

  return (
    <>
      {segments.map((segment, s) => {
        const text = typeof segment === "string" ? segment : segment.text;
        const words = text
          .trim()
          .split(/\s+/)
          .map((word, w) => {
            const i = index++;
            return (
              <Fragment key={w}>
                {w > 0 && " "}
                <span className="split-word">
                  <span style={{ "--i": i, "--delay": `${delay}ms` } as CSSProperties}>
                    {word}
                  </span>
                </span>
              </Fragment>
            );
          });

        return (
          <Fragment key={s}>
            {s > 0 && " "}
            {typeof segment === "string" ? words : <Accent>{words}</Accent>}
          </Fragment>
        );
      })}
    </>
  );
}
