"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const SPRING = { stiffness: 420, damping: 40, mass: 0.5 };
const EASE = [0.16, 1, 0.3, 1] as const;
const QUERY = "(pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/**
 * A labelled cursor bubble that appears only over elements marked with
 * `data-cursor="Label"` (project images, articles, the comparison panel).
 * The native cursor is never hidden. Mounted only for fine pointers without
 * a reduced-motion preference, so touch devices pay nothing beyond this file.
 */
export default function CursorLabel() {
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const [label, setLabel] = useState<string | null>(null);
  const [isLink, setIsLink] = useState(false);
  const x = useSpring(useMotionValue(-100), SPRING);
  const y = useSpring(useMotionValue(-100), SPRING);

  useEffect(() => {
    if (!enabled) return;
    let current: string | null = null;

    function onMove(event: PointerEvent) {
      const first = current === null;
      const target = (event.target as Element | null)?.closest?.("[data-cursor]");
      const next = target?.getAttribute("data-cursor") ?? null;
      if (next !== current) {
        current = next;
        setLabel(next);
        setIsLink(Boolean((event.target as Element | null)?.closest?.("a")));
      }
      if (first && next) {
        // Appear at the pointer instead of flying in from the last position.
        x.jump(event.clientX);
        y.jump(event.clientY);
      }
      x.set(event.clientX);
      y.set(event.clientY);
    }

    function onLeave() {
      current = null;
      setLabel(null);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[80]"
    >
      <AnimatePresence>
        {label && (
          <motion.div
            key="bubble"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="-ml-11 -mt-11 flex size-22 items-center justify-center rounded-full bg-brand text-white"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={label}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="flex items-center gap-1 text-[0.8rem] font-semibold tracking-[-0.01em]"
              >
                {label}
                {isLink && <ArrowUpRight size={14} strokeWidth={2.5} />}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
