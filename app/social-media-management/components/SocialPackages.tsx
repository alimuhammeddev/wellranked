import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";
import PlanCard from "../../components/ui/PlanCard";
import { ButtonLink } from "../../components/ui/Button";
import {
  existingClientHref,
  socialAuditHref,
  socialPlans,
  socialPricingNote,
} from "../../lib/social";

export default function SocialPackages() {
  return (
    <section id="packages" className="scroll-mt-24 bg-paper section-y" data-section="pricing">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Social media packages"
          title={
            <>
              Simple monthly plans. <Accent>Clear scope.</Accent>
            </>
          }
          intro="Transparent monthly rates for social media on its own. Not sure which fits? We'll recommend one during your free Growth Audit."
        />

        <div className="mt-16 grid gap-4 md:mt-20 lg:grid-cols-3 lg:items-stretch" data-placement="pricing">
          {socialPlans.map((plan, index) => (
            <Reveal card key={plan.id} delay={index * 0.06} className="h-full">
              <PlanCard
                index={index}
                name={plan.name}
                tagline={plan.tagline}
                price={plan.price}
                description={plan.description}
                bestFor={plan.scope}
                bestForLabel="Scope: "
                features={plan.features}
                featured={plan.recommended}
                badge="Recommended"
                cta={{ label: `Discuss ${plan.shortName}`, href: socialAuditHref(plan.id) }}
              />
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-muted">
          {socialPricingNote}
        </p>

        {/* Existing-client cross-sell */}
        <div
          className="card-reveal mt-10 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-white p-7 md:flex-row md:items-center md:p-10"
          data-placement="existing-client"
        >
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">
              Already a WellRanked client?
            </h3>
            <p className="mt-3 leading-relaxed text-muted">
              Add social media management to your existing package at
              preferential rates from £225/month. Get your website, Google
              visibility and social media working together through one
              accountable team.
            </p>
          </div>
          <ButtonLink href={existingClientHref} variant="dark" className="shrink-0">
            Discuss adding Social to my package
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
