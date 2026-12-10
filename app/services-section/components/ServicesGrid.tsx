import LeadHighlight from "../../components/ui/LeadHighlight";
import Image from "next/image";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";
import { TextLink } from "../../components/ui/Button";
import { services } from "../../lib/services";

export default function ServicesGrid() {
  return (
    <section id="services" className="bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Our services"
          title={
            <>
              Everything you need <Accent>to grow your business online.</Accent>
            </>
          }
          intro={
            <>
              From websites and SEO to paid advertising and ongoing marketing
              support, our services work together to help your business get
              found, build trust and <LeadHighlight />.
            </>
          }
        />

        <div className="mt-16 md:mt-24">
          {services.map((service, index) => {
            const Icon = service.icon;
            const flip = index % 2 === 1;
            return (
              <Reveal
                as="article"
                key={service.id}
                id={service.id}
                className="group grid scroll-mt-28 gap-8 border-t border-ink/10 py-12 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-14"
              >
                <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
                  <div className="flex items-center gap-4">
                    <span className="text-sm tabular-nums text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex size-11 items-center justify-center rounded-full bg-ink text-white transition-colors duration-500 group-hover:bg-brand">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-6 text-display-sm font-semibold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-paper px-3.5 py-1.5 text-sm text-ink"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <TextLink href={service.href} className="mt-8 text-brand">
                    {service.cta}
                  </TextLink>
                </div>

                <div className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
                  {service.image ? (
                    <div className="relative aspect-[3/2] overflow-hidden rounded-[1.75rem] bg-paper-2">
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04]"
                      />
                    </div>
                  ) : (
                    <div className="relative flex aspect-[3/2] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-ink p-8 text-white md:p-10">
                      <Icon size={36} aria-hidden="true" className="relative text-sky" />
                      <p className="relative font-display text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
                        Website update, flyer, campaign or promotion?{" "}
                        <Accent tone="sky">Consider it handled.</Accent>
                      </p>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
