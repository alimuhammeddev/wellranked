import Reveal from "../../components/Reveal";
import SocialAddOn from "../../components/SocialAddOn";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";
import PlanCard from "../../components/ui/PlanCard";
import { growthPackages } from "../../lib/packages";

export default function PricingCards() {
  return (
    <section id="pricing" className="bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Choose your plan"
          title={
            <>
              One monthly fee. <Accent>Everything working together.</Accent>
            </>
          }
          intro="Every package is designed to remove stress, improve trust and help your business grow online."
        />

        <div className="mt-16 grid gap-4 md:mt-24 lg:grid-cols-3">
          {growthPackages.map((pkg, index) => (
            <Reveal card key={pkg.id} delay={index * 0.06} className="h-full">
              <PlanCard
                index={index}
                name={pkg.name}
                tagline={pkg.tagline}
                price={pkg.price}
                description={pkg.description}
                features={pkg.features}
                featured={pkg.featured}
                bestFor={pkg.bestFor}
                cta={{ label: "Get Started", href: "/growth-audit" }}
              />
            </Reveal>
          ))}
        </div>

        <SocialAddOn />
      </div>
    </section>
  );
}
