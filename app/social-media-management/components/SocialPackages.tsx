import { ChevronDown } from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";
import PlanCard from "../../components/ui/PlanCard";
import { ButtonLink } from "../../components/ui/Button";
import {
  existingClientHref,
  socialAuditHref,
  socialComparison,
  socialPlans,
  socialPricingNote,
} from "../../lib/social";

export default function SocialPackages() {
  return (
    <section id="packages" className="scroll-mt-24 bg-paper section-y" data-section="pricing">
      <div className="container-x">
        <SectionHeading
          index="04"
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

        {/* Full comparison */}
        <div className="mt-20 md:mt-24">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink md:text-3xl">
            Compare monthly deliverables
          </h3>

          {/* Desktop / tablet table */}
          <div className="card-reveal mt-8 hidden overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Social media plan comparison</caption>
              <thead>
                <tr className="bg-ink text-white">
                  <th scope="col" className="px-6 py-5 text-sm font-semibold">Monthly deliverable</th>
                  {socialPlans.map((plan) => (
                    <th key={plan.id} scope="col" className="px-6 py-5 text-sm font-semibold">
                      {plan.shortName}
                      {plan.recommended && (
                        <span className="ml-2 rounded-full bg-sky px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-ink">
                          Recommended
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {socialComparison.map((row) => (
                  <tr key={row.label} className="border-t border-ink/8 even:bg-paper/60">
                    <th scope="row" className="px-6 py-4 font-medium text-ink">{row.label}</th>
                    {row.values.map((value, i) => (
                      <td
                        key={i}
                        className={`px-6 py-4 ${value === "—" || value === "Not included" ? "text-muted" : "text-ink"} ${i === 1 ? "bg-mist/50 font-medium" : ""}`}
                      >
                        {value === "—" ? <span aria-label="Not included">—</span> : value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile accordions with explicit counts */}
          <div className="mt-8 space-y-3 md:hidden">
            {socialPlans.map((plan, planIndex) => (
              <details
                key={plan.id}
                className="group rounded-[1.5rem] border border-ink/10 bg-white"
                open={plan.recommended}
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block font-display text-lg font-semibold text-ink">{plan.name}</span>
                    <span className="text-sm text-muted">
                      {plan.price}/month{plan.recommended ? " • Recommended" : ""}
                    </span>
                  </span>
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className="shrink-0 text-ink transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <dl className="border-t border-ink/10 px-6 py-2">
                  {socialComparison.map((row) => (
                    <div key={row.label} className="flex justify-between gap-4 border-b border-ink/8 py-3 last:border-0">
                      <dt className="text-sm text-muted">{row.label}</dt>
                      <dd className="text-right text-sm font-medium text-ink">
                        {row.values[planIndex] === "—" ? "Not included" : row.values[planIndex]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
          </div>
        </div>

        {/* Existing-client cross-sell */}
        <div
          className="card-reveal mt-6 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-white p-7 md:flex-row md:items-center md:p-10"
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
