import ServiceHero from "./components/ServiceHero";
import ServicesGrid from "./components/ServicesGrid";
import GrowthProcess from "./components/GrowthProcess";
import WhyChooseUs from "./components/ChooseUs";
import FinalCTA from "../components/CTA";
import JsonLd from "../components/JsonLd";
import { createBreadcrumbSchema, createPageMetadata } from "../seo";

export const metadata = createPageMetadata(
  "SEO Services & Digital Marketing Agency | Wellranked",
  "Explore Wellranked's SEO and digital marketing services to improve search visibility, attract qualified traffic, and generate more leads for your business.",
  "/services-section",
);

export default function ServicesSection() {
  return (
    <>
      <JsonLd data={createBreadcrumbSchema("Services", "/services-section")} />
      <ServiceHero />
      <ServicesGrid />
      <GrowthProcess />
      <WhyChooseUs />
      <FinalCTA />
    </>
  );
}
