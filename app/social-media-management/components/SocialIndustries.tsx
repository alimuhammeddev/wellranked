import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";
import { TextLink } from "../../components/ui/Button";

const industries = [
  { name: "Beauty & wellness", content: "Service explainers, introductions and permitted testimonials" },
  { name: "Trades & construction", content: "Project progress, workmanship and quote requests" },
  { name: "Dental & healthcare", content: "Practice introductions and approved patient education" },
  { name: "Fitness & physiotherapy", content: "Exercise education, studio tours and consultations" },
  { name: "Retail & e-commerce", content: "Product demonstrations, collections and new arrivals" },
];

export default function SocialIndustries() {
  return (
    <section className="bg-paper section-y">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Industries we can help"
          title={
            <>
              Content that fits <Accent>how your customers buy.</Accent>
            </>
          }
          intro="Every sector earns trust differently. Here is the kind of content that supports enquiries in the industries we work with."
          action={<TextLink href="/industries">See all industries</TextLink>}
        />

        <ul className="mt-16 divide-y divide-ink/10 border-y border-ink/10 md:mt-20">
          {industries.map(({ name, content }, i) => (
            <Reveal as="li" key={name} delay={i * 0.04}>
              <div className="grid gap-2 py-7 md:grid-cols-12 md:items-baseline md:gap-8">
                <span className="text-sm tabular-nums text-muted md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink md:col-span-4">
                  {name}
                </h3>
                <p className="leading-relaxed text-muted md:col-span-7 md:text-lg">{content}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          For regulated services, all content is approved by you and checked
          against the relevant advertising and claims rules before publishing.
        </p>
      </div>
    </section>
  );
}
