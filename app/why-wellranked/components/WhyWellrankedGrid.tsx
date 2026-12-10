import LeadHighlight from "../../components/ui/LeadHighlight";
import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  Layers3,
  TrendingUp,
} from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";

const features = [
  {
    title: "We Reduce Your Workload",
    description:
      "Running a business is demanding enough without chasing designers, updating your website, writing social posts, managing reviews or trying to understand SEO. We take care of the day-to-day marketing tasks so you can focus on serving your customers.",
    icon: BriefcaseBusiness,
  },
  {
    title: "We Focus on Practical Growth",
    description:
      "Everything we do is designed to improve your visibility, build trust and generate more enquiries. No unnecessary jargon, just work that helps customers choose your business.",
    icon: TrendingUp,
  },
  {
    title: "Built for UK SMEs",
    description:
      "Our services are designed for independent businesses, sole traders and growing local companies, not large corporations with enterprise-sized budgets.",
    icon: Building2,
  },
  {
    title: "Everything Works Together",
    description:
      "Your website, SEO, Google Business Profile, reviews, social media, email marketing and advertising all perform better when they're connected through one strategy.",
    icon: Layers3,
  },
  {
    title: "Simple Reporting",
    description:
      "We provide straightforward updates showing what we've completed, what has improved and what we'll focus on next, so you always know how your marketing is performing.",
    icon: BarChart3,
  },
];

export default function WhyWellrankedGrid() {
  const [lead, ...rest] = features;
  const LeadIcon = lead.icon;

  return (
    <section id="why-grid" className="bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Why businesses trust us"
          title={
            <>
              A smarter way <Accent>to grow online.</Accent>
            </>
          }
          intro={
            <>
              We don&apos;t just provide marketing services. We become an
              extension of your business, making sure every part of your online
              presence works together to <LeadHighlight />.
            </>
          }
        />

        <div className="mt-16 grid gap-4 md:mt-20 lg:grid-cols-12">
          {/* Lead reason */}
          <Reveal card className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-white md:p-12 lg:col-span-5">
            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between">
                <span className="font-serif text-6xl italic text-sky">01</span>
                <span className="flex size-12 items-center justify-center rounded-full bg-white text-ink">
                  <LeadIcon size={20} aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-auto pt-16 text-display-sm font-semibold">{lead.title}</h3>
              <p className="mt-5 leading-relaxed text-white/70 md:text-lg">{lead.description}</p>
            </div>
          </Reveal>

          <div className="grid gap-4 lg:col-span-7">
          {rest.map(({ title, description, icon: Icon }, index) => (
            <Reveal card
              key={title}
              delay={(index % 2) * 0.06}
              className="group rounded-[2rem] border border-ink/8 bg-paper p-8 transition-colors duration-500 hover:bg-mist md:p-10"
            >
              <div className="flex items-start gap-6 md:gap-8">
                <span className="font-serif text-4xl italic leading-none text-brand md:text-5xl">
                  {String(index + 2).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-semibold text-ink">{title}</h3>
                    <Icon size={20} aria-hidden="true" className="mt-1 shrink-0 text-ink/40 transition-colors group-hover:text-brand" />
                  </div>
                  <p className="mt-3 leading-relaxed text-muted">{description}</p>
                </div>
              </div>
            </Reveal>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
