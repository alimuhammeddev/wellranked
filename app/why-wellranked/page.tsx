import WhyWellrankedHero from "./components/WhyWellrankedHero";
import WhyWellrankedGrid from "./components/WhyWellrankedGrid";
import WhyUs from "../components/home/WhyUs";
import FinalCTA from "../components/CTA";
import Accent from "../components/ui/Accent";
import JsonLd from "../components/JsonLd";
import { createBreadcrumbSchema, createPageMetadata } from "../seo";

export const metadata = createPageMetadata(
  "Why Choose Wellranked? | SEO & Digital Marketing",
  "Discover why businesses choose Wellranked for SEO and digital marketing support. Explore how a tailored strategy can improve search visibility, attract relevant traffic, and drive sustainable growth.",
  "/why-wellranked",
);

export default function WhyWellRanked() {
  return (
    <>
      <JsonLd data={createBreadcrumbSchema("Why Wellranked", "/why-wellranked")} />
      <WhyWellrankedHero />
      <WhyWellrankedGrid />
      <WhyUs
        index="02"
        showLink={false}
        title={
          <>
            Five specialists. <Accent tone="sky">One connected team.</Accent>
          </>
        }
        intro="Instead of hiring a developer, SEO specialist, designer, social manager and ads expert separately, WellRanked runs it all as one connected team, every piece working off the same plan."
      />
      <FinalCTA />
    </>
  );
}
