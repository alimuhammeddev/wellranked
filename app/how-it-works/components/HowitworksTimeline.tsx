"use client";

import RevealText from "../../components/ui/RevealText";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  AnimatePresence,
} from "motion/react";
import Eyebrow from "../../components/ui/Eyebrow";
import Accent from "../../components/ui/Accent";
import { processSteps } from "../../lib/process";

const EASE = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Scroll-driven journey. On desktop the section pins and vertical scrolling
 * moves the stages sideways, with a progress line that lights each stage in
 * turn. On mobile, and for reduced-motion users, it becomes a vertical
 * timeline with a scroll-linked rail. The layout switch is pure CSS, so there
 * is no layout shift on hydration.
 */
export default function HowItWorksTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Hold briefly at both ends so the first and last stages can be read.
  const travel = useTransform(scrollYProgress, [0.06, 0.94], [0, 1], { clamp: true });
  const x = useTransform(travel, (v) => -v * distance);

  useMotionValueEvent(travel, "change", (v) => {
    const next = Math.min(processSteps.length - 1, Math.floor(v * processSteps.length));
    setActive((current) => (current === next ? current : next));
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - track.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const pinned = distance > 0;

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-title"
      className="relative bg-white lg:motion-safe:h-[440vh]"
    >
      <div className="section-y overflow-hidden lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:flex lg:motion-safe:h-svh lg:motion-safe:flex-col lg:motion-safe:justify-center lg:motion-safe:py-0 lg:motion-safe:pt-20">
        <div className="container-x grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Eyebrow index="01">Our process</Eyebrow>
            <h2
              id="process-title"
              className="split-reveal mt-6 text-display-md font-semibold text-ink"
            >
              <RevealText>From your first conversation <Accent>to long-term growth.</Accent></RevealText>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-muted lg:col-span-4">
            Every stage is designed to make marketing simple, transparent and
            effective, so you always know what happens next.
          </p>
        </div>

        {/* Desktop progress line with a stage marker for each step */}
        <div aria-hidden="true" className="container-x mt-12 hidden lg:motion-safe:block">
          <div className="flex items-center gap-6">
            <span className="relative block h-7 w-14 overflow-hidden font-display text-2xl font-semibold tabular-nums text-ink">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={active}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="absolute inset-0 leading-7"
                >
                  {pad(active + 1)}
                </motion.span>
              </AnimatePresence>
            </span>
            <div className="relative h-px flex-1 bg-ink/10">
              <motion.div
                style={{ scaleX: travel }}
                className="absolute inset-0 origin-left bg-brand"
              />
              <div className="absolute inset-0 flex justify-between">
                {processSteps.map((step, i) => (
                  <span
                    key={step.title}
                    className={`relative -top-[5px] size-[11px] rounded-full border transition-colors duration-500 ${
                      i <= active ? "border-brand bg-brand" : "border-ink/20 bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>
            <span className="font-display text-sm font-semibold tabular-nums text-muted">
              {pad(processSteps.length)}
            </span>
          </div>
        </div>

        <div className="relative mt-14 lg:motion-safe:mt-12">
          {/* Mobile / reduced-motion rail */}
          <div
            aria-hidden="true"
            className="container-x pointer-events-none absolute inset-x-0 bottom-8 top-8 lg:motion-safe:hidden"
          >
            <div className="relative h-full">
              <div className="absolute inset-y-0 left-[1.6rem] w-px bg-ink/10 md:left-[2.1rem]">
                <div className="rail-fill h-full w-full bg-brand" />
              </div>
            </div>
          </div>

          <motion.ol
            ref={trackRef}
            style={pinned ? { x } : undefined}
            className="container-x relative flex flex-col gap-12 will-change-transform lg:motion-safe:flex-row lg:motion-safe:gap-6"
          >
            {processSteps.map(({ title, description, icon: Icon }, index) => {
              const isActive = pinned ? index === active : false;
              const isDone = pinned && index < active;
              return (
                <li
                  key={title}
                  className="group relative grid shrink-0 grid-cols-[3.25rem_1fr] gap-6 md:grid-cols-[4.25rem_1fr] md:gap-10 lg:motion-safe:block lg:motion-safe:w-[26rem] xl:motion-safe:w-[30rem]"
                >
                  <span className="relative z-10 flex size-13 items-center justify-center rounded-full border border-ink/10 bg-white font-display text-base font-semibold tabular-nums text-ink md:size-17 md:text-xl lg:motion-safe:hidden">
                    {pad(index + 1)}
                  </span>

                  <div
                    className={`relative flex flex-col overflow-hidden rounded-[1.75rem] p-7 transition-colors duration-700 ease-out-expo md:p-9 lg:motion-safe:min-h-[clamp(15rem,38svh,22rem)] ${
                      isActive ? "bg-ink text-white" : "bg-paper text-ink"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-6">
                      <span
                        className={`hidden font-display text-[clamp(3.5rem,8svh,5.5rem)] font-semibold leading-none tracking-[-0.06em] tabular-nums transition-colors duration-700 lg:motion-safe:block ${
                          isActive ? "text-sky" : isDone ? "text-brand/30" : "text-ink/10"
                        }`}
                      >
                        {pad(index + 1)}
                      </span>
                      <Icon
                        size={24}
                        aria-hidden="true"
                        className={`mt-1 shrink-0 transition-[color,transform] duration-700 ease-out-expo ${
                          isActive ? "rotate-[-8deg] text-sky" : "text-brand"
                        }`}
                      />
                    </div>
                    <h3 className="text-2xl font-semibold md:text-3xl lg:motion-safe:mt-auto lg:motion-safe:pt-10">
                      {title}
                    </h3>
                    <p
                      className={`mt-4 max-w-lg leading-relaxed transition-colors duration-700 md:text-lg ${
                        isActive ? "text-white/70" : "text-muted"
                      }`}
                    >
                      {description}
                    </p>
                  </div>
                </li>
              );
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
