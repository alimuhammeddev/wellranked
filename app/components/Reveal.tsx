import type { ComponentPropsWithoutRef, CSSProperties } from "react";

interface RevealProps extends ComponentPropsWithoutRef<"div"> {
  /** Stagger, in seconds. Mapped onto the scroll-driven animation range. */
  delay?: number;
  as?: "div" | "li" | "article" | "section";
  /** Card entrance: rises and settles into place once, triggered on view. */
  card?: boolean;
}

/**
 * Scroll-driven reveal (CSS `animation-timeline: view()`).
 * Pure CSS progressive enhancement: content is always rendered and visible
 * for crawlers and browsers without support or with reduced motion.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  style,
  as = "div",
  card = false,
  ...attributes
}: RevealProps) {
  // All supported tags accept the same attributes we pass through.
  const Tag = as as "div";
  const offset = Math.min(delay * 60, 30);
  const mergedStyle =
    offset && !card
      ? ({ ...style, "--reveal-offset": `${offset}%` } as CSSProperties)
      : style;

  return (
    <Tag className={`${card ? "card-reveal" : "reveal"} ${className}`} style={mergedStyle} {...attributes}>
      {children}
    </Tag>
  );
}
