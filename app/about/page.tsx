import AboutHero from "./component/AboutHero";
import AboutValues from "./component/AboutValues";
import FAQSection, { aboutFaqs } from "./component/FAQ";
import FinalCTA from "../components/CTA";
import JsonLd from "../components/JsonLd";
import { createBreadcrumbSchema, createPageMetadata } from "../seo";

export const metadata = createPageMetadata(
  "About Wellranked | SEO & Digital Marketing Experts",
  "Learn about WellRanked and its approach to SEO and digital marketing. Discover how data-driven strategies help businesses improve search visibility, attract relevant traffic, and grow online.",
  "/about",
);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: aboutFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function About() {
  return (
    <>
      <JsonLd data={createBreadcrumbSchema("About", "/about")} />
      <JsonLd data={faqSchema} />
      <AboutHero />
      <AboutValues />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
