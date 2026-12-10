import GrowthSupportHero from "./components/GrowthHero";
import ProblemsSection from "./components/ProblemSection";
import GrowthServices from "./components/GrowthServices";
import GrowthPricing from "./components/GrowthPricing";
import { growthFaqs } from "./components/GrowthFAQ";
import FAQSection from "../about/component/FAQ";
import FinalCTA from "../components/CTA";
import Accent from "../components/ui/Accent";
import JsonLd from "../components/JsonLd";
import { createBreadcrumbSchema, createPageMetadata } from "../seo";

export const metadata = createPageMetadata(
  "Growth Support Services for Businesses | Wellranked",
  "Get expert growth support to strengthen your digital presence, attract the right audience, improve marketing performance, and build sustainable business growth with WellRanked.",
  "/growth-support",
);

export default function GrowthSupport() {
  return (
    <>
      <JsonLd data={createBreadcrumbSchema("Growth Support", "/growth-support")} />
      <GrowthSupportHero />
      <ProblemsSection />
      <GrowthServices />
      <GrowthPricing />
      <FAQSection
        index="04"
        faqs={growthFaqs}
        title={
          <>
            Everything you need to know <Accent>about Growth Support.</Accent>
          </>
        }
        intro="Here are answers to the questions we receive most often about our Growth Support service."
      />
      <FinalCTA />
    </>
  );
}
