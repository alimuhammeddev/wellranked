"use client";

import RevealText from "./ui/RevealText";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { services } from "../lib/services";
import Eyebrow from "./ui/Eyebrow";
import Accent from "./ui/Accent";
import { TextLink } from "./ui/Button";
import { StackCard, StackScope } from "./ui/Stack";
import { stackItemClass, stackItemStyle } from "../lib/stack";

const EASE = [0.16, 1, 0.3, 1] as const;
const showcase = services.filter((service) => service.image);
const COUNT = showcase.length;
const pad = (n: number) => String(n).padStart(2, "0");

const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(PIN_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/**
 * Services as a scroll-driven horizontal track, matching the How It Works
 * journey. On desktop the section pins and vertical scrolling slides the
 * cards sideways while a progress line and counter follow and the current
 * card turns dark. On mobile (and with reduced motion) it is a swipeable
 * row of cards. The layout switch is pure CSS, so nothing shifts on load.
 */
export default function SolutionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);
  const pinned = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PIN_QUERY).matches,
    () => false,
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Hold briefly at both ends so the first and last cards can be read.
  const travel = useTransform(scrollYProgress, [0.05, 0.95], [0, 1], { clamp: true });
  const x = useTransform(travel, (v) => -v * distance);

  useMotionValueEvent(travel, "change", (v) => {
    const next = Math.min(COUNT - 1, Math.floor(v * COUNT));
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
  }, [pinned]);

  return (
    <section
      ref={sectionRef}
      id="services-overview"
      aria-labelledby="services-overview-title"
      className="relative bg-paper lg:motion-safe:h-[520vh]"
    >
      <div className="section-y overflow-clip lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:flex lg:motion-safe:h-svh lg:motion-safe:flex-col lg:motion-safe:justify-center lg:motion-safe:py-0 lg:motion-safe:pt-24">
        {/* Heading */}
        <div className="container-x grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Eyebrow index="05">One team. One monthly fee.</Eyebrow>
            <h2
              id="services-overview-title"
              className="split-reveal mt-6 text-display-md font-semibold text-ink lg:motion-safe:mt-4 lg:motion-safe:text-[clamp(2rem,0.6rem+2.6vw,3.4rem)]"
            >
              <RevealText>Everything your marketing needs, <Accent>under one roof.</Accent></RevealText>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="max-w-md text-lg leading-relaxed text-muted lg:motion-safe:text-[0.95rem]">
              Instead of hiring a developer, SEO specialist, designer, social
              manager and ads expert separately, WellRanked runs it all as one
              connected team, every piece working off the same plan.
            </p>
            <TextLink href="/services-section" className="mt-5 lg:motion-safe:mt-3">
              See all services
            </TextLink>
          </div>
        </div>

        {/* Progress line with a marker per service (desktop pinned only) */}
        <div aria-hidden="true" className="container-x mt-[clamp(1.25rem,3svh,2.5rem)] hidden lg:motion-safe:block">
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
                {showcase.map((service, i) => (
                  <span
                    key={service.id}
                    className={`relative -top-[5px] size-[11px] rounded-full border transition-colors duration-500 ${
                      i <= active ? "border-brand bg-brand" : "border-ink/20 bg-paper"
                    }`}
                  />
                ))}
              </div>
            </div>
            <span className="font-display text-sm font-semibold tabular-nums text-muted">
              {pad(COUNT)}
            </span>
          </div>
        </div>

        {/* Track */}
        <StackScope total={COUNT}>
        <motion.ol
          ref={trackRef}
          style={pinned && distance > 0 ? { x } : undefined}
          className="container-x mt-12 flex flex-col lg:no-scrollbar lg:snap-x lg:snap-mandatory lg:flex-row lg:gap-6 lg:overflow-x-auto lg:pb-2 lg:will-change-transform lg:motion-safe:mt-[clamp(1.25rem,3svh,2.5rem)] lg:motion-safe:snap-none lg:motion-safe:overflow-visible lg:motion-safe:pb-0"
        >
          {showcase.map((service, index) => {
            const isActive = pinned && index === active;
            const isDone = pinned && index < active;
            const Icon = service.icon;
            return (
              <li
                key={service.id}
                className={`group relative w-full shrink-0 lg:w-[26rem] lg:snap-start xl:w-[29rem] ${stackItemClass}`}
                style={stackItemStyle(index)}
              >
                <StackCard index={index}>
                <article
                  className={`flex h-full flex-col overflow-hidden rounded-[1.75rem] border bg-white p-3 text-ink transition-colors duration-700 ease-out-expo ${
                    isActive ? "border-brand" : "border-transparent"
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-paper-2 lg:motion-safe:aspect-auto lg:motion-safe:h-[clamp(6.5rem,20svh,14rem)]">
                    {service.image && (
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        sizes="(min-width: 1280px) 29rem, (min-width: 1024px) 26rem, (min-width: 768px) 24rem, 82vw"
                        className={`object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06] ${
                          isActive ? "scale-[1.03]" : ""
                        }`}
                      />
                    )}
                    <span className="absolute left-3 top-3 flex size-10 items-center justify-center rounded-full bg-white text-ink">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-3 pb-3 pt-5 md:px-4 lg:motion-safe:pt-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-[1.45rem] font-semibold leading-[1.1] tracking-[-0.035em] xl:text-[1.65rem]">
                        {service.title}
                      </h3>
                      <span
                        className={`font-display text-sm font-semibold tabular-nums transition-colors duration-700 ${
                          isActive || isDone ? "text-brand" : "text-ink/30"
                        }`}
                      >
                        {pad(index + 1)}
                      </span>
                    </div>
                    <p
                      className="mt-3 text-[0.95rem] leading-relaxed text-muted"
                    >
                      {service.summary}
                    </p>
                    <Link
                      href={service.href}
                      className="group/cta mt-auto inline-flex items-center gap-3 self-start pt-5 text-sm font-semibold text-ink lg:motion-safe:pt-4"
                    >
                      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-size-[0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-expo group-hover/cta:bg-size-[100%_1px]">
                        {service.cta}
                      </span>
                      <span className="relative flex size-8 items-center justify-center overflow-hidden rounded-full bg-brand text-white">
                        <ArrowUpRight
                          size={15}
                          aria-hidden="true"
                          className="transition-transform duration-500 ease-out-expo group-hover/cta:translate-x-[150%] group-hover/cta:-translate-y-[150%]"
                        />
                        <ArrowUpRight
                          size={15}
                          aria-hidden="true"
                          className="absolute -translate-x-[150%] translate-y-[150%] transition-transform duration-500 ease-out-expo group-hover/cta:translate-x-0 group-hover/cta:translate-y-0"
                        />
                      </span>
                    </Link>
                  </div>
                </article>
                </StackCard>
              </li>
            );
          })}
        </motion.ol>
        </StackScope>

        <p className="container-x mt-5 hidden text-sm text-muted lg:block lg:motion-safe:hidden">
          Scroll sideways to see all {COUNT} services
        </p>
      </div>
    </section>
  );
}
