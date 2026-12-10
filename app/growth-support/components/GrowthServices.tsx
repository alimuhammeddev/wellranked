import {
  CalendarDays,
  Camera,
  FileText,
  Inbox,
  MessageCircleMore,
  RefreshCcw,
  type LucideIcon,
} from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";

const services: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: MessageCircleMore,
    title: "Customer Message Management",
    description:
      "Professional replies across agreed channels using your approved information and tone.",
  },
  {
    icon: Camera,
    title: "Video Editing",
    description:
      "We edit your videos into professional, engaging content that's ready to publish across your marketing channels.",
  },
  {
    icon: CalendarDays,
    title: "Booking Coordination",
    description:
      "We help customers select approved times and keep your booking information organised.",
  },
  {
    icon: RefreshCcw,
    title: "Customer Follow-up",
    description:
      "We follow up with incomplete enquiries, unpaid orders or unconfirmed bookings.",
  },
  {
    icon: Inbox,
    title: "Inbox Organisation",
    description:
      "Every conversation is categorised so you know what is new, confirmed, pending or escalated.",
  },
  {
    icon: FileText,
    title: "Daily Summaries",
    description: "See what happened, what converted and what still needs your attention.",
  },
];

export default function GrowthServices() {
  return (
    <section className="bg-paper section-y">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="What we can handle"
          title={
            <>
              Every customer interaction, <Accent>handled professionally.</Accent>
            </>
          }
          intro="From the first enquiry to the final follow-up, Growth Support helps your business stay organised, responsive and focused on serving customers."
        />

        <ul className="mt-16 grid gap-x-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={(index % 3) * 0.05}
              className="group border-t border-ink/10 py-10"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-brand transition-all duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:bg-brand group-hover:text-white">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-8 text-xl font-semibold text-ink md:text-2xl">{title}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-muted">{description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
