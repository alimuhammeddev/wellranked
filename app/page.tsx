import Hero from "./components/Hero";
import TrustSection, { CommitmentMarquee } from "./components/Trust";
import PainSection from "./components/Pain";
import SolutionSection from "./components/Solution";
import SocialPromo from "./components/home/SocialPromo";
import WhyUs from "./components/home/WhyUs";
import Process from "./components/home/Process";
import PackagesPreview from "./components/Packages";
import IndustriesGrid from "./industries/components/IndustriesGrid";
import Insights from "./components/home/Insights";
import FinalCTA from "./components/CTA";
import JsonLd from "./components/JsonLd";
import { createHomePageSchema, createPageMetadata } from "./seo";

const homeTitle = "Outsourced Marketing for UK Small Businesses | Wellranked";
const homeDescription =
  "Your outsourced marketing department. Expert SEO, content and social media for UK small businesses, without the cost of an in-house team.";

export const metadata = createPageMetadata(homeTitle, homeDescription, "/");

export default function Home() {
  return (
    <>
      <JsonLd data={createHomePageSchema(homeTitle, homeDescription)} />
      <Hero />
      <CommitmentMarquee />
      <PackagesPreview index="01" />
      <IndustriesGrid index="02" />
      <TrustSection />
      <PainSection />
      <SolutionSection />
      <SocialPromo />
      <WhyUs index="06" />
      <Process index="07" />
      <Insights />
      <FinalCTA />
    </>
  );
}
