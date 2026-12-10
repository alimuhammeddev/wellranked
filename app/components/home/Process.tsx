import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Accent from "../ui/Accent";
import { TextLink } from "../ui/Button";
import { StackCard, StackList } from "../ui/Stack";
import { processSteps } from "../../lib/process";
import { stackItemClass, stackItemStyle } from "../../lib/stack";

const pad = (n: number) => String(n).padStart(2, "0");
const total = processSteps.length;

/**
 * Six-step process. Desktop: a 3 x 2 grid of step cards, the first one
 * highlighted as the starting point. Small screens: the same cards stack on
 * top of each other as you scroll.
 */
export default function Process({ index = "05" }: { index?: string }) {
  return (
    <section className="bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="How it works"
          title={
            <>
              A simple process built for <Accent>busy business owners.</Accent>
            </>
          }
          intro="From your free Growth Audit to ongoing monthly support, every step is focused on helping your business grow without adding more work to your day."
          action={<TextLink href="/how-it-works">See the full process</TextLink>}
        />

        <StackList
          total={total}
          className="mt-16 md:mt-20 lg:grid lg:grid-cols-3 lg:gap-5"
        >
          {processSteps.map(({ title, description, icon: Icon }, i) => {
            const first = i === 0;
            return (
              <li key={title} className={stackItemClass} style={stackItemStyle(i)}>
                <StackCard
                  index={i}
                  className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] border p-7 transition-[border-color,translate] duration-500 ease-out-expo max-lg:min-h-[19rem] sm:p-9 lg:min-h-[21rem] lg:hover:-translate-y-1.5 ${
                    first
                      ? "border-brand bg-brand text-white"
                      : "border-ink/10 bg-paper text-ink lg:hover:border-brand"
                  }`}
                >
                  {/* Oversized step number in the corner */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-2 -top-6 select-none font-display text-[8.5rem] font-semibold leading-none tracking-[-0.06em] tabular-nums transition-colors duration-500 ${
                      first ? "text-white/12" : "text-ink/[0.05] group-hover:text-brand/15"
                    }`}
                  >
                    {pad(i + 1)}
                  </span>

                  <div className="relative flex items-center gap-3">
                    <span
                      className={`flex size-12 items-center justify-center rounded-full transition-colors duration-500 ${
                        first
                          ? "bg-white text-brand"
                          : "bg-white text-brand group-hover:bg-brand group-hover:text-white"
                      }`}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                        first ? "text-white/80" : "text-muted"
                      }`}
                    >
                      Step {pad(i + 1)}
                    </span>
                  </div>

                  <h3 className="relative mt-auto pt-12 text-2xl font-semibold leading-tight sm:text-3xl lg:text-2xl">
                    {title}
                  </h3>
                  <p
                    className={`relative mt-3 leading-relaxed sm:text-lg lg:text-base ${
                      first ? "text-white/80" : "text-muted"
                    }`}
                  >
                    {description}
                  </p>

                  {/* Journey progress: how far along this step is */}
                  <div className="relative mt-7 flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className={`relative h-1 flex-1 overflow-hidden rounded-full ${
                        first ? "bg-white/25" : "bg-ink/10"
                      }`}
                    >
                      <span
                        className={`absolute inset-y-0 left-0 rounded-full ${
                          first ? "bg-white" : "bg-brand"
                        }`}
                        style={{ width: `${((i + 1) / total) * 100}%` }}
                      />
                    </span>
                    {first ? (
                      <Link
                        href="/growth-audit"
                        className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-white"
                      >
                        Start here
                        <span className="flex size-7 items-center justify-center rounded-full bg-white text-brand transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </span>
                      </Link>
                    ) : (
                      <span className="shrink-0 text-sm tabular-nums text-muted">
                        {pad(i + 1)} / {pad(total)}
                      </span>
                    )}
                  </div>
                </StackCard>
              </li>
            );
          })}
        </StackList>
      </div>
    </section>
  );
}
