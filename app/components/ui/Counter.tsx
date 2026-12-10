"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

function format(n: number, prefix: string, pad: number) {
  return `${prefix}${String(Math.round(n)).padStart(pad, "0")}`;
}

/**
 * Counts up to a real figure when it scrolls into view. The final value is
 * rendered on the server, so crawlers, no-JS visitors and reduced-motion
 * users always see the true number.
 */
export default function Counter({
  value,
  prefix = "",
  pad = 0,
}: {
  value: number;
  prefix?: string;
  pad?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  const text = format(value, prefix, pad);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (!inView) {
      // Park at zero until visible; the server HTML keeps the real figure.
      el.textContent = format(0, prefix, pad);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        el.textContent = format(n, prefix, pad);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, prefix, pad]);

  return (
    <span ref={ref} className="tabular-nums">
      {text}
    </span>
  );
}
