import Image from "next/image";
import { ButtonLink } from "../../components/ui/Button";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";

const industries = [
  {
    title: "Plumbers & Heating Engineers",
    description:
      "Emergency and local search demand makes Google visibility, reviews and fast lead response essential.",
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Electricians",
    description:
      "Customers compare local providers quickly. A better website, Google profile and review system can make you the safer choice.",
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Roofers",
    description:
      "High-value jobs mean even a small increase in qualified leads can create major ROI.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Dentists",
    description:
      "Patients choose based on trust, reviews, visibility and website credibility.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Aesthetic Clinics",
    description:
      "Your brand, visuals, reviews and social content directly influence bookings.",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Solicitors",
    description:
      "Legal clients need trust before they enquire. Strong positioning and clear service pages matter.",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Accountants",
    description:
      "Professional websites and local visibility help convert business owners into clients.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Estate Agents",
    description:
      "Local trust, listings and consistent marketing improve authority and enquiries.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Cleaning, Removals & Pest Control",
    description:
      "Highly searchable services where fast response and local visibility make the difference.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
  },
];

/* Column spans on large screens: a deliberate rhythm rather than a uniform grid. */
const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

export default function IndustriesGrid({ index = "01" }: { index?: string }) {
  return (
    <section id="industries" className="bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="Industries we help grow"
          title={
            <>
              Every industry has <Accent>different challenges.</Accent>
            </>
          }
          intro="We tailor your website, SEO and digital marketing strategy to attract more of the customers you want."
        />

        <ul className="mt-16 grid gap-x-5 gap-y-12 md:mt-20 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-16">
          {industries.map(({ title, description, image }, index) => (
            <Reveal card
              as="li"
              key={title}
              delay={(index % 3) * 0.05}
              className={`group ${spans[index]}`}
            >
              <div className="relative h-64 overflow-hidden rounded-[1.5rem] bg-paper-2 md:h-72 lg:h-80">
                <div className="parallax-img absolute inset-0">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
                  />
                </div>
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold tabular-nums text-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-6 grid gap-3 md:grid-cols-[1fr_1.1fr] md:gap-6">
                <h3 className="text-2xl font-semibold leading-tight text-ink">{title}</h3>
                <p className="leading-relaxed text-muted">{description}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal card className="mt-20 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-paper p-8 md:flex-row md:items-center md:p-10">
          <p className="max-w-xl font-display text-2xl font-semibold tracking-[-0.03em] text-ink">
            Don&apos;t see your industry? Get in touch and we&apos;ll tell you honestly whether we can help.
          </p>
          <ButtonLink href="/contact" variant="dark" className="shrink-0">
            Talk to us
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
