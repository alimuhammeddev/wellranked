import { BadgeCheck, Clock, Eye, MessageSquarePlus } from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";
import { TextLink } from "../../components/ui/Button";

const benefits = [
  {
    title: "Stay visible",
    description:
      "Show up consistently with relevant, professional content that keeps your business in front of potential customers.",
    icon: Eye,
  },
  {
    title: "Build instant credibility",
    description:
      "Help potential customers understand what makes your business different, see your expertise and feel confident getting in touch.",
    icon: BadgeCheck,
  },
  {
    title: "Generate more opportunities",
    description:
      "Create content with clear calls to action designed to encourage enquiries, website visits and bookings.",
    icon: MessageSquarePlus,
  },
  {
    title: "Get your time back",
    description:
      "Let our team handle planning, editing, captions, publishing and reporting, so you can focus on serving your customers.",
    icon: Clock,
  },
];

const journey = ["Discover", "Trust", "Enquire", "Follow up"];

export default function SocialBenefits() {
  return (
    <section className="bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Why WellRanked Social"
          title={
            <>
              Your business <Accent>deserves to be seen.</Accent>
            </>
          }
          intro="You are busy running your business. Finding time to create content, reply to enquiries and keep your online presence consistent shouldn't become another full-time job. That's where WellRanked Social comes in."
        />

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
          {benefits.map(({ title, description, icon: Icon }, i) => (
            <Reveal card as="li" key={title} delay={i * 0.05} className="h-full">
              <div className="flex h-full flex-col rounded-[1.75rem] border border-ink/10 bg-paper p-7">
                <span className="flex size-12 items-center justify-center rounded-full bg-white text-brand">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-10 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{description}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <div className="card-reveal mt-6 rounded-[1.75rem] bg-ink p-8 text-white md:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <h3 className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] font-semibold leading-tight tracking-[-0.03em]">
                More than just posting. <span className="font-serif font-normal italic text-sky">A plan for growth.</span>
              </h3>
              <p className="mt-5 max-w-md leading-relaxed text-white/70">
                Every post has a purpose. We combine education, brand
                storytelling, social proof and promotional content to support
                the customer journey from discovery to enquiry.
              </p>
            </div>

            <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
              {journey.map((stage, i) => (
                <li key={stage} className="relative rounded-2xl border border-white/10 p-5">
                  <span className="text-xs font-semibold tabular-nums text-sky">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-6 font-display text-lg font-semibold">{stage}</p>
                  {i < journey.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-2.5 top-1/2 z-10 hidden size-5 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-[0.7rem] text-white sm:flex"
                    >
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-10">
          <TextLink href="#services">See what&apos;s included</TextLink>
        </div>
      </div>
    </section>
  );
}
