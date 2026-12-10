import Reveal from "./Reveal";
import SectionHeading from "./ui/SectionHeading";
import Accent from "./ui/Accent";
import PlanCard from "./ui/PlanCard";
import { TextLink } from "./ui/Button";
import { growthPackages } from "../lib/packages";

export default function PackagesPreview({ index = "02" }: { index?: string }) {
  return (
    <section className="bg-paper section-y">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="Pricing"
          title={
            <>
              Simple monthly packages. <Accent>No hidden costs.</Accent>
            </>
          }
          intro="Choose the level of support your business needs today. Upgrade whenever you are ready to grow."
          action={<TextLink href="/package-section#compare">Compare every feature</TextLink>}
        />

        <div className="mt-16 grid gap-4 md:mt-20 lg:grid-cols-3 lg:items-stretch">
          {growthPackages.map((pkg, index) => (
            <Reveal card key={pkg.id} delay={index * 0.06} className="h-full">
              <PlanCard
                index={index}
                name={pkg.shortName}
                tagline={pkg.tagline}
                price={pkg.price}
                description={pkg.summary}
                features={pkg.highlights}
                featured={pkg.featured}
                cta={{ label: `Choose ${pkg.shortName}`, href: "/growth-audit" }}
              />
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Meta and Google advertising spend is billed separately from your monthly package.
        </p>
      </div>
    </section>
  );
}
