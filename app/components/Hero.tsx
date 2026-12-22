import LeadHighlight from "./ui/LeadHighlight";
import Link from "next/link";
import { Snowflake } from "lucide-react";
import { FESTIVE } from "../lib/festive";
import { ButtonLink } from "./ui/Button";
import SplitText from "./ui/SplitText";
import { services } from "../lib/services";

const proofPoints = ["Clear monthly pricing", "One connected team", "Plain-English reports"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div className="container-x flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center pb-16 pt-32 text-center md:pb-20 md:pt-40">
        <p className="rise inline-flex items-center gap-3 rounded-full border border-ink/10 bg-white py-1.5 pl-1.5 pr-4 text-sm text-ink">
          <span className="rounded-full bg-ink px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white">
            UK
          </span>
          Helping UK small businesses grow online
        </p>

        <h1 className="split-load mt-8 max-w-[15ch] text-balance text-[clamp(2.75rem,1.2rem+5.2vw,6.75rem)] font-semibold leading-[0.95] tracking-tighter text-ink md:max-w-[17ch]">
          <SplitText
            delay={120}
            segments={[
              "Your outsourced",
              { text: "marketing department", accent: true },
              "for less than the cost of one employee.",
            ]}
          />
        </h1>

        <p className="rise mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:650ms] md:mt-10 md:text-xl">
          WellRanked helps UK small businesses{" "}
          <LeadHighlight />
          , get found, trusted and chosen by
          managing your website, Google visibility, reviews, content, graphics,
          social posts and lead generation, all under one simple monthly
          package.
        </p>

        <div className="rise mt-10 flex w-full flex-col justify-center gap-3 [animation-delay:750ms] sm:w-auto sm:flex-row">
          <ButtonLink href="/growth-audit" size="lg">
            Book Your Free Growth Audit
          </ButtonLink>
          <ButtonLink href="/services-section" variant="outline" size="lg">
            Explore Our Services
          </ButtonLink>
        </div>

        <ul className="rise mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted [animation-delay:850ms]">
          {proofPoints.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-px w-4 rank-line" />
              {point}
            </li>
          ))}
        </ul>

        {FESTIVE && (
          <p className="rise mt-8 inline-flex items-center gap-2 font-serif text-lg italic text-brand [animation-delay:900ms]">
            <Snowflake size={15} aria-hidden="true" className="text-sky" />
            Season&apos;s greetings from all of us at WellRanked
            <Snowflake size={15} aria-hidden="true" className="text-sky" />
          </p>
        )}
      </div>

      {/* Everything that's included, as an index along the bottom edge */}
      <nav aria-label="Services included" className="rise border-t border-ink/10 [animation-delay:950ms]">
        <ul className="container-x flex flex-wrap justify-center gap-x-1 gap-y-1 py-4 lg:justify-between">
          {services.map((service, index) => (
            <li key={service.id}>
              <Link
                href={`/services-section#${service.id}`}
                className="group/svc flex items-baseline gap-1.5 px-2 py-1.5 text-sm text-ink transition-colors duration-300 hover:text-brand"
              >
                <span className="text-[0.7rem] tabular-nums text-muted transition-colors duration-300 group-hover/svc:text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-size-[0%_1px] bg-bottom-left bg-no-repeat transition-[background-size] duration-500 ease-out-expo group-hover/svc:bg-size-[100%_1px]">
                  {service.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
