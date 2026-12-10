import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";
import PlanCard from "../../components/ui/PlanCard";
import { supportPlans } from "../../lib/packages";

export default function GrowthPricing() {
  return (
    <section id="pricing" className="bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Growth Support pricing"
          title={
            <>
              Flexible support plans <Accent>built around your business.</Accent>
            </>
          }
          intro="Choose the level of support that matches your enquiry volume, communication channels and day-to-day operational needs."
        />

        <div className="mt-16 grid gap-4 md:mt-20 lg:grid-cols-3">
          {supportPlans.map((plan, index) => (
            <Reveal card key={plan.name} delay={index * 0.06} className="h-full">
              <PlanCard
                index={index}
                name={plan.name}
                tagline={plan.tagline}
                price={plan.price}
                description={plan.description}
                features={plan.features}
                featured={plan.featured}
                bestFor={plan.bestFor}
                cta={{ label: "Check Availability", href: "/contact" }}
              />
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Growth Support can be purchased on its own or added to any WellRanked marketing package.
        </p>
      </div>
    </section>
  );
}
