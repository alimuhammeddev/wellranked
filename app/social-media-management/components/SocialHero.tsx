import Link from "next/link";
import { Check, HelpCircle, Play } from "lucide-react";
import Eyebrow from "../../components/ui/Eyebrow";
import Accent from "../../components/ui/Accent";
import RevealText from "../../components/ui/RevealText";
import { ButtonLink } from "../../components/ui/Button";
import { socialAuditHref } from "../../lib/social";

/** A labelled concept of a business feed. No figures, no fake engagement. */
function ConceptPreview() {
  return (
    <figure className="rise rounded-[2rem] bg-white p-4 [animation-delay:320ms] sm:p-5">
      <div className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-brand font-display text-sm font-semibold text-white">
          YB
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">Your business</p>
          <p className="text-xs text-muted">Planned, created and published by WellRanked</p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl bg-ink p-4 text-white">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-sky">Video</span>
          <span className="flex size-11 items-center justify-center self-center rounded-full bg-white/15">
            <Play size={18} aria-hidden="true" className="translate-x-px fill-white" />
          </span>
          <p className="font-display text-lg font-semibold leading-tight">Meet the team</p>
        </div>

        <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl bg-brand p-4 text-white">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white/75">Carousel</span>
          <p className="font-display text-lg font-semibold leading-tight">3 things to know before you book</p>
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="h-1.5 w-5 rounded-full bg-white" />
            <span className="size-1.5 rounded-full bg-white/45" />
            <span className="size-1.5 rounded-full bg-white/45" />
          </span>
        </div>

        <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl bg-mist p-4 text-ink">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand">Brand</span>
          <p className="font-display text-lg font-semibold leading-tight">Why customers choose us</p>
          <ul className="space-y-1.5 text-xs text-ink/75">
            {["Local and trusted", "Clear pricing"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check size={12} aria-hidden="true" className="text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl border border-ink/10 bg-paper p-4 text-ink">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-muted">FAQ</span>
          <HelpCircle size={30} aria-hidden="true" className="text-brand" />
          <p className="font-display text-lg font-semibold leading-tight">How long does it take?</p>
        </div>
      </div>

      <figcaption className="mt-4 px-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
        Concept preview
      </figcaption>
    </figure>
  );
}

export default function SocialHero() {
  return (
    <section className="relative overflow-hidden bg-paper pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="rise">
          <ol className="flex items-center gap-2 text-sm text-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-brand">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink/30">/</li>
            <li>
              <Link href="/services-section" className="transition-colors hover:text-brand">
                Services
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink/30">/</li>
            <li aria-current="page" className="text-ink">
              Social Media Management
            </li>
          </ol>
        </nav>

        <div className="mt-10 grid items-center gap-12 md:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7" data-placement="hero">
            <div className="rise [animation-delay:60ms]">
              <Eyebrow>Social media management for UK businesses</Eyebrow>
            </div>
            <h1 className="split-reveal mt-6 text-[clamp(2.25rem,1.4rem+3.4vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
              <RevealText>
                Be seen. Build trust. <Accent>Win more customers.</Accent>
              </RevealText>
            </h1>
            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-muted [animation-delay:200ms] md:text-xl">
              Professional social media management for UK businesses. We plan,
              create and publish content that helps you attract the right
              audience and turn interest into enquiries, while you focus on
              running your business.
            </p>
            <p className="rise mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink [animation-delay:240ms]">
              <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
              Packages from £245 per month.
            </p>
            <div className="rise mt-8 flex flex-col gap-3 [animation-delay:280ms] sm:flex-row sm:flex-wrap">
              <ButtonLink href={socialAuditHref()} size="lg" className="justify-between sm:justify-start">
                Book a free Growth Audit
              </ButtonLink>
              <ButtonLink href="#packages" variant="outline" size="lg" className="justify-between sm:justify-start">
                View social media packages
              </ButtonLink>
            </div>
            <p className="rise mt-4 text-sm text-muted [animation-delay:300ms]">
              Free, no-obligation conversation about your business.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ConceptPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
