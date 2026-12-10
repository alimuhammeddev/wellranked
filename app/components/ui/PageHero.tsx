import RevealText from "./RevealText";
import Link from "next/link";
import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Breadcrumb label for the current page. */
  crumb: string;
  actions?: ReactNode;
  /** Optional content rendered under the intro row (e.g. highlights). */
  children?: ReactNode;
  /** Giant faint word set behind the heading, for art direction. */
  watermark?: string;
};

/**
 * Shared editorial hero for internal pages: breadcrumb, oversized heading and
 * a split intro row. Animates on load rather than on scroll.
 */
export default function PageHero({
  eyebrow,
  title,
  intro,
  crumb,
  actions,
  children,
  watermark,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-paper pt-32 md:pt-40">
      {watermark && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-24 select-none font-display text-[22vw] font-bold leading-none tracking-[-0.06em] text-ink/[0.035] md:top-16"
        >
          {watermark}
        </span>
      )}

      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="rise">
          <ol className="flex items-center gap-2 text-sm text-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-brand">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink/30">
              /
            </li>
            <li aria-current="page" className="text-ink">
              {crumb}
            </li>
          </ol>
        </nav>

        <div className="mt-10 md:mt-14">
          <div className="rise [animation-delay:60ms]">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1 className="split-reveal mt-6 max-w-[17ch] text-display-xl font-semibold text-ink [animation-delay:120ms] md:max-w-[19ch]">
            <RevealText>{title}</RevealText>
          </h1>
        </div>

        {(intro || actions) && (
          <div className="rise mt-10 grid gap-8 border-t border-ink/10 py-10 [animation-delay:220ms] md:mt-14 lg:grid-cols-12 lg:gap-10">
            <div className="hidden lg:col-span-4 lg:block">
              <span
                aria-hidden="true"
                className="block h-px w-16 rank-line mt-3.5"
              />
            </div>
            <div className="lg:col-span-8">
              {intro && (
                <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted md:text-xl">
                  {intro}
                </div>
              )}
              {actions && (
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {actions}
                </div>
              )}
            </div>
          </div>
        )}

        {children && <div className="pb-16 md:pb-24">{children}</div>}
        {!children && <div className="pb-6 md:pb-10" />}
      </div>
    </section>
  );
}
