import type { CSSProperties } from "react";

/**
 * Classes for each stacking `<li>`: sticky below `lg`, so each card slides
 * over the last and the next section only appears once the stack is done.
 */
export const stackItemClass =
  "max-lg:sticky max-lg:top-[var(--stack-top)] max-lg:pb-[10vh] max-lg:last:pb-0";

/** Staggers each card's sticky offset so the stacked edges stay visible. */
export function stackItemStyle(index: number): CSSProperties {
  return { "--stack-top": `calc(5.5rem + ${index * 1.1}rem)` } as CSSProperties;
}
