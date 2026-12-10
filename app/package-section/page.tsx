import PackagesHero from "./components/PackageHero";
import PricingCards from "./components/PricingCards";
import PricingComparison from "./components/PricingComparison";
import PricingNote from "./components/PricingNote";
import FinalCTA from "../components/CTA";
import JsonLd from "../components/JsonLd";
import { createBreadcrumbSchema, createPageMetadata } from "../seo";

export const metadata = createPageMetadata(
  "SEO Packages & Digital Marketing Services | Wellranked",
  "Discover Wellranked's SEO packages and digital marketing services designed to improve search visibility, attract relevant traffic, and support sustainable business growth.",
  "/package-section",
);

export default function Packages() {
  return (
    <>
      <JsonLd data={createBreadcrumbSchema("Growth Packages", "/package-section")} />
      <PackagesHero />
      <PricingCards />
      <PricingComparison />
      <PricingNote />
      <FinalCTA
        title={
          <>
            Not sure which package is <span className="font-serif font-normal italic text-sky">right for you?</span>
          </>
        }
        intro="That is exactly why we offer a free Growth Audit. We will review your website, Google visibility, reviews and online presence, then recommend the package that will deliver the biggest impact for your business, without any pressure or obligation."
      />
    </>
  );
}
