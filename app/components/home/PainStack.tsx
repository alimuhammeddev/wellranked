"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Globe, Palette, Search, Star, type LucideIcon } from "lucide-react";

export type PainPoint = { tag: string; before: string; after: string };

const ICONS: Record<string, LucideIcon> = {
  Website: Globe,
  Google: Search,
  Reviews: Star,
  Social: Palette,
};

const EASE = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Stacking cards: each card pins below the header and the next one slides
 * over it, leaving a neat stack of edges. The page only moves on to the next
 * section once every card has landed. Earlier cards shrink back slightly as
 * the stack grows, which gives depth without shadows.
 */
export default function PainStack({ rows }: { rows: PainPoint[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={ref} className="relative">
      {rows.map((row, index) => (
        <StackCard
          key={row.tag}
          row={row}
          index={index}
          total={rows.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}

function StackCard({
  row,
  index,
  total,
  progress,
}: {
  row: PainPoint;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const Icon = ICONS[row.tag] ?? Globe;
  const isLast = index === total - 1;

  // Once the next card starts arriving, ease this one back a touch.
  const start = (index + 1) / total;
  const scale = useTransform(progress, [Math.min(start, 1) - 1 / total, 1], [1, 1 - (total - 1 - index) * 0.04]);

  return (
    <div
      className={`sticky ${isLast ? "" : "pb-[14vh]"}`}
      style={{ top: `calc(6.5rem + ${index * 1.4}rem)` }}
    >
      <motion.article
        style={reduce ? undefined : { scale }}
        className="grid origin-top overflow-hidden rounded-[2rem] border border-ink/10 bg-white md:grid-cols-12 md:min-h-[24rem]"
      >
        {/* Without */}
        <div className="flex flex-col bg-paper-2 p-7 md:col-span-5 md:p-10">
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full border border-ink/15 text-ink">
                <Icon size={17} aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink">
                {row.tag}
              </span>
            </span>
            <span className="font-display text-sm font-semibold tabular-nums text-muted">
              {pad(index + 1)} / {pad(total)}
            </span>
          </div>

          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-muted md:mt-auto">
            Without WellRanked
          </p>
          <p className="mt-3 font-display text-[1.6rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink/55 md:text-[2rem]">
            {/* Strike-through drawn as a background so it crosses every line */}
            <motion.span
              initial={{ backgroundSize: "0% 2px" }}
              whileInView={{ backgroundSize: "100% 2px" }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 1, ease: EASE, delay: 0.25 }}
              className="bg-[linear-gradient(var(--color-brand),var(--color-brand))] bg-position-[0_58%] bg-no-repeat [box-decoration-break:clone]"
            >
              {row.before}
            </motion.span>
          </p>
        </div>

        {/* With */}
        <div className="flex flex-col bg-ink p-7 text-white md:col-span-7 md:p-10">
          <div className="flex justify-end">
            <motion.span
              initial={{ rotate: -14, opacity: 0, y: 8 }}
              whileInView={{ rotate: -6, opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.55 }}
              className="rounded-md border-2 border-sky px-2.5 py-1 text-[0.7rem] font-black uppercase tracking-[0.18em] text-sky"
            >
              Handled
            </motion.span>
          </div>

          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-sky md:mt-auto">
            With WellRanked
          </p>
          <p className="mt-3 max-w-xl font-display text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[2.6rem]">
            {row.after}
          </p>
        </div>
      </motion.article>
    </div>
  );
}
