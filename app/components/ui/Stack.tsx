"use client";

import {
  createContext,
  useContext,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

/**
 * Stacking cards for small screens. Each item is made sticky with CSS (see
 * `stackItemClass`), so the next card slides over the last and the page only
 * moves on once every card has landed (sticky classes live in lib/stack.ts). This file adds the finishing touch:
 * earlier cards ease back slightly as the stack grows. Desktop is untouched.
 */

const SMALL_QUERY = "(max-width: 1023.98px)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(SMALL_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

const StackContext = createContext<{ progress: MotionValue<number>; total: number } | null>(
  null,
);

export function StackList({
  total,
  className = "",
  children,
}: {
  total: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <StackContext.Provider value={{ progress: scrollYProgress, total }}>
      <ol ref={ref} className={className}>
        {children}
      </ol>
    </StackContext.Provider>
  );
}

/** Same as StackList, but a plain wrapper for when the list element is owned elsewhere. */
export function StackScope({
  total,
  className = "",
  children,
}: {
  total: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <StackContext.Provider value={{ progress: scrollYProgress, total }}>
      <div ref={ref} className={className}>
        {children}
      </div>
    </StackContext.Provider>
  );
}

export function StackCard({
  index,
  className = "",
  children,
}: {
  index: number;
  className?: string;
  children: ReactNode;
}) {
  const ctx = useContext(StackContext);
  const reduce = useReducedMotion();
  const small = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(SMALL_QUERY).matches,
    () => false,
  );

  const total = ctx?.total ?? 1;
  const zero = useMotionValue(0);
  const scale = useTransform(
    ctx?.progress ?? zero,
    [index / total, 1],
    [1, 1 - (total - 1 - index) * 0.04],
  );

  return (
    <motion.div
      style={small && !reduce ? { scale } : undefined}
      className={`h-full origin-top ${className}`}
    >
      {children}
    </motion.div>
  );
}
