import { Calendar, HelpCircle, Megaphone, Package } from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";

const notes = [
  {
    icon: Megaphone,
    title: "Advertising Spend",
    description:
      "Meta and Google advertising spend is billed separately from your monthly package.",
    tag: "Billed separately",
  },
  {
    icon: Package,
    title: "Package Availability",
    description:
      "Recommendations may vary depending on your business type, location and current marketing setup.",
    tag: "Tailored to you",
  },
  {
    icon: Calendar,
    title: "Flexible Monthly Plans",
    description:
      "No complicated long-term contracts. Upgrade your package whenever your business grows.",
    tag: "No lock-in",
  },
  {
    icon: HelpCircle,
    title: "Need Help Choosing?",
    description:
      "Book a free Growth Audit and we'll recommend the package that's right for your business.",
    tag: "Free audit",
  },
];

export default function PricingNote() {
  return (
    <section className="bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Before you choose"
          title="A few things worth knowing."
          intro="We believe in clear pricing with no surprises. Here is what you should know before selecting your package."
        />

        <ul className="mt-16 grid gap-x-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {notes.map(({ icon: Icon, title, description, tag }, index) => (
            <Reveal as="li" key={title} delay={index * 0.05} className="border-t border-ink/10 py-10">
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-full bg-mist text-brand">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  {tag}
                </span>
              </div>
              <h3 className="mt-8 text-xl font-semibold text-ink">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
