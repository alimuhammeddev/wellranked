import { BarChart3, ClipboardCheck, Rocket, Search } from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";

const steps = [
  {
    title: "Discover",
    description:
      "We start by understanding your business, goals, current marketing and where your biggest opportunities lie.",
    icon: Search,
  },
  {
    title: "Plan",
    description:
      "We create a tailored strategy covering your website, SEO, Google profile and marketing priorities.",
    icon: ClipboardCheck,
  },
  {
    title: "Launch",
    description:
      "Our team implements your website improvements, optimises your online presence and launches your campaigns.",
    icon: Rocket,
  },
  {
    title: "Grow",
    description:
      "We continually monitor, improve and refine your marketing to generate more enquiries and long-term growth.",
    icon: BarChart3,
  },
];

export default function GrowthProcess() {
  return (
    <section className="relative overflow-hidden bg-ink text-white section-y">
      <div className="container-x relative">
        <SectionHeading
          tone="light"
          index="02"
          eyebrow="Our process"
          title={
            <>
              A clear process that <Accent tone="sky">delivers real results.</Accent>
            </>
          }
          intro="We make digital marketing simple. From your first consultation to ongoing optimisation, every step is focused on helping your business attract more customers and grow with confidence."
        />

        <ol className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 md:mt-20 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, description, icon: Icon }, index) => (
            <Reveal card
              as="li"
              key={title}
              delay={index * 0.05}
              className="group flex min-h-80 flex-col bg-ink p-8 transition-colors duration-500 hover:bg-brand md:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm tabular-nums text-white/50 group-hover:text-white/80">
                  Step {String(index + 1).padStart(2, "0")}
                </span>
                <Icon size={20} aria-hidden="true" className="text-sky group-hover:text-white" />
              </div>
              <h3 className="mt-auto pt-16 font-display text-5xl font-semibold tracking-[-0.045em]">
                {title}
              </h3>
              <p className="mt-4 leading-relaxed text-white/65 group-hover:text-white/90">
                {description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
