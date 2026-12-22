import { ArrowUpRight, Play } from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";
import { ButtonLink } from "../../components/ui/Button";
import { socialAuditHref } from "../../lib/social";

const samples = [
  {
    format: "Video / Reel",
    title: "Meet the expert",
    description: "Introduce the people behind the service.",
    tone: "bg-ink text-white",
    accent: "text-sky",
    visual: (
      <span className="flex size-14 items-center justify-center rounded-full bg-white/15">
        <Play size={22} aria-hidden="true" className="translate-x-0.5 fill-white" />
      </span>
    ),
  },
  {
    format: "Carousel",
    title: "3 things to know",
    description: "Educate customers and answer objections.",
    tone: "bg-brand text-white",
    accent: "text-white/75",
    visual: (
      <span aria-hidden="true" className="flex gap-2">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className="flex size-11 items-center justify-center rounded-xl bg-white/15 font-display font-semibold"
          >
            {n}
          </span>
        ))}
      </span>
    ),
  },
  {
    format: "Graphic",
    title: "Ready to book?",
    description: "Create a clear route to your enquiry page.",
    tone: "bg-navy text-white",
    accent: "text-sky",
    visual: (
      <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">
        Book now
        <ArrowUpRight size={15} aria-hidden="true" />
      </span>
    ),
  },
];

export default function SocialSamples() {
  return (
    <section className="bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Sample content"
          title={
            <>
              Imagine what your business <Accent>could look like online.</Accent>
            </>
          }
          intro="From short-form video and branded graphics to educational carousels and customer-focused campaigns, we create content that reflects your business and speaks to the people you want to reach."
        />

        <ul className="mt-16 grid gap-4 md:mt-20 md:grid-cols-3">
          {samples.map((sample, i) => (
            <Reveal card as="li" key={sample.title} delay={i * 0.06} className="h-full">
              <article
                className={`flex aspect-[4/5] h-full flex-col justify-between rounded-[1.75rem] p-7 md:p-8 ${sample.tone}`}
              >
                <p className={`text-xs font-bold uppercase tracking-[0.16em] ${sample.accent}`}>
                  {sample.format}
                </p>
                <div>
                  {sample.visual}
                  <h3 className="mt-8 font-display text-[clamp(2rem,1.4rem+1.8vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
                    {sample.title}
                  </h3>
                  <p className="mt-4 text-white/75">{sample.description}</p>
                </div>
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/60">
                  Illustrative concept
                </p>
              </article>
            </Reveal>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between" data-placement="samples">
          <p className="max-w-md text-sm text-muted">
            These are illustrative concepts. We create content around your real
            business, services and customers.
          </p>
          <ButtonLink href={socialAuditHref()}>Let&apos;s create content for your business</ButtonLink>
        </div>
      </div>
    </section>
  );
}
