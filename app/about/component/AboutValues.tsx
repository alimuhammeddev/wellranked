import RevealText from "../../components/ui/RevealText";
import {
  Building2,
  HeartHandshake,
  Layers3,
  MessageCircleMore,
  TrendingUp,
} from "lucide-react";
import Reveal from "../../components/Reveal";
import Eyebrow from "../../components/ui/Eyebrow";
import Accent from "../../components/ui/Accent";

const beliefs = [
  {
    title: "Small Businesses Deserve Better Marketing",
    description:
      "Every independent business should have access to clear, affordable marketing support without the complexity or cost typically associated with large agencies.",
    icon: Building2,
  },
  {
    title: "Marketing Should Reduce Stress",
    description:
      "Running your business is already demanding. Our role is to take marketing off your plate so you can focus on serving customers and growing your business.",
    icon: HeartHandshake,
  },
  {
    title: "Everything Works Better Together",
    description:
      "Your website, SEO, reviews, social media and content deliver stronger results when they're managed as one connected marketing system.",
    icon: Layers3,
  },
  {
    title: "Practical Advice Over Jargon",
    description:
      "We explain what matters in plain English and focus on actions that genuinely improve your visibility, reputation and enquiries.",
    icon: MessageCircleMore,
  },
  {
    title: "The Right System Creates Growth",
    description:
      "Consistent marketing builds trust over time. The right systems help small businesses become the obvious choice in their local area.",
    icon: TrendingUp,
  },
];

export default function AboutValues() {
  return (
    <>
      <section id="our-values" className="bg-white section-y">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <Eyebrow index="01">What we believe</Eyebrow>
                <h2 className="split-reveal mt-6 text-display-md font-semibold text-ink">
                  <RevealText>The principles behind <Accent>everything we do.</Accent></RevealText>
                </h2>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                  WellRanked exists to make digital marketing simpler, more
                  affordable and more effective for small businesses. These
                  principles shape every recommendation we make and every
                  service we deliver.
                </p>
              </Reveal>
            </div>
          </div>

          <ol className="border-t border-ink/10 lg:col-span-7">
            {beliefs.map(({ title, description, icon: Icon }, index) => (
              <Reveal
                as="li"
                key={title}
                delay={index * 0.03}
                className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-b border-ink/10 py-10 md:grid-cols-[5rem_1fr_auto] md:gap-x-8"
              >
                <span className="font-serif text-5xl italic leading-none text-brand md:text-6xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold leading-tight text-ink">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted md:text-lg">
                    {description}
                  </p>
                </div>
                <span className="hidden size-12 items-center justify-center rounded-full border border-ink/10 text-ink transition-all duration-500 ease-out-expo group-hover:border-brand group-hover:bg-brand group-hover:text-white md:flex">
                  <Icon size={20} aria-hidden="true" />
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper section-y">
        <Reveal className="container-x max-w-5xl text-center">
          <Eyebrow className="justify-center">Our goal is simple</Eyebrow>
          <p className="split-reveal mt-8 font-display text-[clamp(1.8rem,1.1rem+2.6vw,3.4rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink">
<RevealText>We want every small business to have access to professional
            marketing support without the cost, confusion or complexity of
            traditional agencies.{" "}
            <Accent>When your business succeeds, we&apos;ve done our job.</Accent></RevealText>
          </p>
        </Reveal>
      </section>
    </>
  );
}
