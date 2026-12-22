import LeadHighlight from "./ui/LeadHighlight";
import RevealText from "./ui/RevealText";
import Image from "next/image";
import { Check } from "lucide-react";
import mark from "./assets/icon.svg";
import { ButtonLink } from "./ui/Button";
import Accent from "./ui/Accent";
import Eyebrow from "./ui/Eyebrow";
import Reveal from "./Reveal";

const auditIncludes = [
  "Website Performance Review",
  "Google Visibility Analysis",
  "Simple Action Plan, No Obligation",
];

type FinalCTAProps = {
  title?: React.ReactNode;
  intro?: React.ReactNode;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
};

/** Rotating circular label: a small, crafted detail rather than a gradient blob. */
function AuditSeal() {
  const text = "Free Growth Audit • No obligation • Plain English •";
  return (
    <div
      aria-hidden="true"
      className="relative hidden size-44 shrink-0 lg:block xl:size-52"
    >
      <svg
        viewBox="0 0 200 200"
        className="size-full motion-safe:animate-[spin_28s_linear_infinite]"
      >
        <defs>
          <path
            id="seal-path"
            d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
          />
        </defs>
        <text className="fill-white/70 font-sans text-[10px] font-medium uppercase">
          <textPath href="#seal-path" textLength="486" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 m-auto flex size-20 items-center justify-center rounded-full bg-white p-4 xl:size-24">
        <Image src={mark} alt="" className="size-full" />
      </div>
    </div>
  );
}

export default function FinalCTA({
  title = (
    <>
      Want to know what&apos;s stopping your business from getting{" "}
      <Accent tone="sky">more enquiries?</Accent>
    </>
  ),
  intro = (
    <>
      Book a free WellRanked Growth Audit and we&apos;ll show you the biggest
      improvements you can make to <LeadHighlight tone="dark" /> from your
      website, Google visibility and reviews.
    </>
  ),
  primary = { label: "Book Your Free Growth Audit", href: "/growth-audit" },
  secondary = { label: "View Packages", href: "/package-section" },
}: FinalCTAProps) {
  return (
    <section className="bg-paper px-3 pb-3 pt-6 md:px-4 md:pb-4 md:pt-8">
      <div className="card-reveal relative overflow-hidden rounded-[2rem] bg-ink text-white md:rounded-[2.5rem]">

        <div className="container-x relative section-y">
          <Reveal className="flex items-start justify-between gap-10">
            <div className="max-w-4xl">
              <Eyebrow tone="light">Free Growth Audit</Eyebrow>
              <h2 className="split-reveal mt-7 text-display-lg font-semibold"><RevealText>{title}</RevealText></h2>
            </div>
            <AuditSeal />
          </Reveal>

          <Reveal
            delay={0.1}
            className="mt-12 grid gap-10 border-t border-white/10 pt-10 md:mt-16 lg:grid-cols-12"
          >
            <p className="text-lg leading-relaxed text-white/70 lg:col-span-4">
              {intro}
            </p>

            <ul className="space-y-3 lg:col-span-4">
              {auditIncludes.map((point) => (
                <li key={point} className="flex items-center gap-3 text-white/85">
                  <span className="flex size-6 items-center justify-center rounded-full bg-white/10">
                    <Check size={13} className="text-sky" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
                <ButtonLink href={primary.href} size="lg">
                  {primary.label}
                </ButtonLink>
                <ButtonLink href={secondary.href} variant="outline-light" size="lg">
                  {secondary.label}
                </ButtonLink>
            </div>
          </Reveal>

          <p className="mt-10 text-sm text-white/45">
            No pressure. No jargon. Just clear advice to help your business grow.
          </p>
        </div>
      </div>
    </section>
  );
}
