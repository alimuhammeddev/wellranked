import { ClipboardList, Clock3, Inbox, MessageCircleMore, type LucideIcon } from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";

const problems: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: MessageCircleMore,
    title: "Slow Responses",
    description:
      "Customers wait too long for replies, causing enquiries to go cold before you can respond.",
  },
  {
    icon: Inbox,
    title: "Scattered Conversations",
    description:
      "Instagram, Facebook and WhatsApp messages become difficult to track and organise.",
  },
  {
    icon: ClipboardList,
    title: "Lost Orders & Bookings",
    description:
      "Important booking details end up across multiple conversations, increasing mistakes.",
  },
  {
    icon: Clock3,
    title: "Missed Opportunities",
    description:
      "Potential customers leave before receiving the information they need to make a decision.",
  },
];

export default function ProblemsSection() {
  return (
    <section className="relative overflow-hidden bg-ink text-white section-y">
      <div className="container-x relative">
        <SectionHeading
          tone="light"
          index="01"
          eyebrow="Common challenges"
          title={
            <>
              Your business is growing.{" "}
              <Accent tone="sky">Your inbox is becoming the bottleneck.</Accent>
            </>
          }
          intro="More enquiries should mean more sales, not more stress. Without a clear system, opportunities disappear before you even have a chance to respond."
        />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 md:mt-20 md:grid-cols-2">
          {problems.map(({ icon: Icon, title, description }, index) => (
            <Reveal card
              as="li"
              key={title}
              delay={index * 0.05}
              className="group bg-ink p-8 transition-colors duration-500 hover:bg-ink-2 md:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                  Issue {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex size-11 items-center justify-center rounded-full bg-white/8 text-sky transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                  <Icon size={18} aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-12 text-2xl font-semibold md:text-3xl">{title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-white/60">{description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
