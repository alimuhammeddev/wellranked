import RevealText from "./ui/RevealText";
import {
  BarChart3,
  Building2,
  Headphones,
  Laptop,
  PoundSterling,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import Eyebrow from "./ui/Eyebrow";
import Accent from "./ui/Accent";
import Counter from "./ui/Counter";
import { services } from "../lib/services";
import { processSteps } from "../lib/process";
import { growthPackages } from "../lib/packages";

// Real figures taken from the site data itself, never invented.
const lowestPrice = Math.min(...growthPackages.map((p) => Number(p.price.replace(/[^0-9]/g, ""))));
const factBorders = [
  "",
  "border-l border-ink/10 pl-5 lg:pl-8",
  "border-t border-ink/10 lg:border-l lg:border-t-0 lg:pl-8",
  "border-l border-t border-ink/10 pl-5 lg:border-t-0 lg:pl-8",
];

const facts = [
  { value: services.length, label: "Services under one roof" },
  { value: processSteps.length, label: "Clear steps from audit to reporting" },
  { value: growthPackages.length, label: "Simple monthly packages" },
  { value: lowestPrice, prefix: "£", label: "Starting price per month" },
];

const commitments = [
  "Clear monthly pricing",
  "No hidden costs",
  "Dedicated support",
  "Simple reports",
  "Practical growth actions",
  "Built for real SMEs",
  "No complicated agency language",
];

const trustItems: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Clear Monthly Pricing",
    description: "No hidden costs or surprise invoices.",
    icon: PoundSterling,
  },
  {
    title: "Dedicated Support",
    description: "A team that knows your business.",
    icon: Headphones,
  },
  {
    title: "Remote Efficient Team",
    description: "Professional marketing support without the overhead.",
    icon: Laptop,
  },
  {
    title: "Simple Reports",
    description: "Easy to understand updates on your progress.",
    icon: BarChart3,
  },
  {
    title: "Practical Growth Actions",
    description: "Recommendations that actually move your business forward.",
    icon: TrendingUp,
  },
  {
    title: "Built for Real SMEs",
    description:
      "Designed specifically for small businesses and sole traders, not corporate brands.",
    icon: Building2,
  },
];

export function CommitmentMarquee() {
  const loop = [...commitments, ...commitments];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-ink py-5 text-white">
      <ul className="animate-marquee flex w-max items-center" aria-label="Our commitments">
        {loop.map((item, index) => (
          <li
            key={`${item}-${index}`}
            aria-hidden={index >= commitments.length}
            className="flex items-center whitespace-nowrap font-display text-lg font-medium tracking-[-0.02em] md:text-xl"
          >
            <span className="px-7 md:px-10">{item}</span>
            <span className="size-1.5 rounded-full bg-sky" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TrustSection() {
  return (
    <section className="bg-paper section-y">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow index="03">Why businesses choose WellRanked</Eyebrow>
          </Reveal>
          <Reveal delay={0.05} className="lg:col-span-8">
            <p className="split-reveal font-display text-[clamp(1.7rem,1.1rem+2.2vw,3rem)] font-medium leading-[1.12] tracking-[-0.03em] text-ink">
<RevealText>Built for UK small businesses, sole traders &amp; independent
              companies. We understand you need{" "}
              <Accent>practical marketing support</Accent>, not complicated agency
              language. Every package is built to be clear, affordable and useful
              from day one.</RevealText>
            </p>
          </Reveal>
        </div>

        <dl className="mt-16 grid grid-cols-2 border-y border-ink/10 lg:mt-24 lg:grid-cols-4">
          {facts.map((fact, index) => (
            <Reveal
              key={fact.label}
              delay={index * 0.04}
              className={`py-8 pr-4 lg:py-10 ${factBorders[index]}`}
            >
              <dt className="sr-only">{fact.label}</dt>
              <dd className="font-display text-[clamp(2.75rem,2rem+3vw,4.75rem)] font-semibold leading-none tracking-[-0.05em] text-ink">
                <Counter value={fact.value} prefix={fact.prefix} />
              </dd>
              <dd aria-hidden="true" className="mt-3 max-w-[14rem] text-sm leading-snug text-muted">
                {fact.label}
              </dd>
            </Reveal>
          ))}
        </dl>

        <ul className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-14">
          {trustItems.map(({ title, description, icon: Icon }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={(index % 3) * 0.05}
              className="group relative border-t border-ink/10 py-8"
            >
              <div className="flex items-start justify-between gap-6">
                <span className="text-sm tabular-nums text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex size-11 items-center justify-center rounded-full border border-ink/10 text-ink transition-all duration-500 ease-out-expo group-hover:-rotate-12 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  <Icon size={18} aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-ink md:mt-10">{title}</h3>
              <p className="mt-2 max-w-xs leading-relaxed text-muted">{description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
