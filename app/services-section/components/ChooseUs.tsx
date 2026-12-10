import RevealText from "../../components/ui/RevealText";
import { BadgeCheck, Check, Clock3, Headphones, TrendingUp } from "lucide-react";
import Reveal from "../../components/Reveal";
import Eyebrow from "../../components/ui/Eyebrow";
import Accent from "../../components/ui/Accent";
import { ButtonLink } from "../../components/ui/Button";

const features = [
  {
    title: "Built for Small Businesses",
    description:
      "Every strategy is designed around the needs of local businesses, sole traders and growing SMEs. No unnecessary complexity, just practical marketing that works.",
    icon: BadgeCheck,
  },
  {
    title: "Results You Can Measure",
    description:
      "We focus on improving visibility, generating enquiries and helping your business grow with clear, measurable outcomes.",
    icon: TrendingUp,
  },
  {
    title: "Ongoing Marketing Support",
    description:
      "Need a website update, a new promotion or help with your online presence? We're here whenever you need us.",
    icon: Headphones,
  },
  {
    title: "Fast Response Times",
    description:
      "Business moves quickly. That's why we deliver updates, improvements and support without unnecessary delays.",
    icon: Clock3,
  },
];

const promises = [
  "Everything managed under one roof",
  "Clear communication and transparent pricing",
  "Designed specifically for UK SMEs",
  "Long-term support as your business grows",
];

export default function WhyChooseUs() {
  return (
    <section className="bg-paper section-y">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow index="03">Why choose WellRanked</Eyebrow>
            <h2 className="split-reveal mt-6 text-display-md font-semibold text-ink">
              <RevealText>A digital partner that <Accent>helps your business grow.</Accent></RevealText>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              We don&apos;t just build websites or run marketing campaigns. We
              become an extension of your business, helping you attract more
              customers, build trust and create sustainable long-term growth.
            </p>
            <ul className="mt-8 space-y-3">
              {promises.map((item) => (
                <li key={item} className="flex items-center gap-3 text-ink">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <Check size={13} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href="/contact" variant="dark" size="lg" className="mt-10">
              Talk To WellRanked
            </ButtonLink>
          </div>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {features.map(({ title, description, icon: Icon }, index) => (
            <Reveal card
              as="li"
              key={title}
              delay={(index % 2) * 0.06}
              className={`group rounded-[1.75rem] bg-white p-8 transition-transform duration-500 ease-out-expo hover:-translate-y-1 ${index % 2 === 1 ? "sm:mt-12" : ""}`}
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-mist text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-10 text-xl font-semibold text-ink md:text-2xl">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
