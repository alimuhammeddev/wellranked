import { Check, Minus } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../ui/SectionHeading";
import Accent from "../ui/Accent";
import { ButtonLink } from "../ui/Button";

const separateRoles = [
  "Web developer",
  "SEO specialist",
  "Graphic designer",
  "Social media manager",
  "Ads expert",
];

const oneTeam = [
  "Everything managed under one roof",
  "Clear communication and transparent pricing",
  "Designed specifically for UK SMEs",
  "Long-term support as your business grows",
];

const highlights = [
  {
    title: "One Marketing Partner",
    description: "Everything your business needs managed in one place.",
  },
  {
    title: "Practical Growth",
    description: "Focused on visibility, trust and generating more enquiries.",
  },
  {
    title: "Built for UK SMEs",
    description: "Affordable solutions designed for independent businesses.",
  },
];

type WhyUsProps = {
  index?: string;
  title?: React.ReactNode;
  intro?: string;
  showLink?: boolean;
};

export default function WhyUs({
  index = "04",
  title = (
    <>
      Because small businesses need{" "}
      <Accent tone="sky">more than another agency.</Accent>
    </>
  ),
  intro = "Traditional agencies often sell individual services, while freelancers usually solve one problem at a time. WellRanked gives you one joined-up marketing team that keeps your business visible, trusted and consistently active online.",
  showLink = true,
}: WhyUsProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white section-y">
      <div className="container-x relative">
        <SectionHeading
          tone="light"
          index={index}
          eyebrow="Why WellRanked"
          title={title}
          intro={intro}
        />

        <div className="mt-16 grid gap-4 md:mt-20 lg:grid-cols-2">
          {/* The usual way */}
          <Reveal card className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              The usual way
            </p>
            <p className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-white/80 md:text-3xl">
              Five suppliers. Five briefs. Five invoices.
            </p>
            <ul className="mt-8 space-y-2.5">
              {separateRoles.map((role, index) => (
                <li
                  key={role}
                  className="flex items-center justify-between rounded-2xl border border-dashed border-white/15 px-5 py-3.5 text-white/60"
                  style={{ marginLeft: `${(index % 2) * 1.25}rem` }}
                >
                  <span>{role}</span>
                  <Minus size={16} aria-hidden="true" className="text-white/30" />
                </li>
              ))}
            </ul>
          </Reveal>

          {/* The WellRanked way */}
          <Reveal
            delay={0.08}
            className="card-reveal relative overflow-hidden rounded-[1.75rem] bg-brand p-7 md:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 size-80 rounded-full border-[40px] border-white/10"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              The WellRanked way
            </p>
            <p className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
              One connected team, working off the same plan.
            </p>
            <ul className="relative mt-8 space-y-2.5">
              {oneTeam.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 rounded-2xl bg-white/10 px-5 py-3.5"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-brand">
                    <Check size={13} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            {showLink && (
              <div className="relative mt-8">
                <ButtonLink href="/why-wellranked" variant="light">
                  Why choose us
                </ButtonLink>
              </div>
            )}
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3 md:gap-8">
          {highlights.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 0.05}>
              <span className="font-serif text-4xl italic text-sky">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 max-w-xs leading-relaxed text-white/60">
                {item.description}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
